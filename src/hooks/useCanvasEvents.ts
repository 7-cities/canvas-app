import { useCallback } from "react";
import Konva from "konva";
import { nanoid } from "nanoid";
import { useCanvasStore } from "@/store/useCanvasStore";
import type {
  CanvasElement,
  FreehandElement,
  RectElement,
  CircleElement,
  EllipseElement,
  LineElement,
  ArrowElement,
  StarElement,
  TriangleElement,
  TextElement,
} from "@/store/types";
import { DEFAULT_FONT_FAMILY } from "@/lib/constants";

function getRelativePos(stage: Konva.Stage) {
  const pos = stage.getRelativePointerPosition();
  return pos || { x: 0, y: 0 };
}

export function useCanvasEvents() {
  const {
    activeTool,
    strokeColor,
    fillColor,
    brushSize,
    fontSize,
    isDrawing,
    currentDrawingId,
    shapeStartPos,
    currentShapeId,
    addElement,
    updateElement,
    appendPointsToElement,
    setIsDrawing,
    setCurrentDrawingId,
    setShapeStartPos,
    setCurrentShapeId,
    setSelectedIds,
    clearSelection,
    pushHistory,
    setActiveTool,
  } = useCanvasStore.getState();

  const handleMouseDown = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
      const state = useCanvasStore.getState();
      const stage = e.target.getStage();
      if (!stage) return;

      const pos = getRelativePos(stage);

      if (state.activeTool === "draw") {
        const id = nanoid();
        const hasFill = state.fillColor !== "transparent";
        const newLine: FreehandElement = {
          id,
          type: "freehand",
          x: 0,
          y: 0,
          rotation: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          visible: true,
          draggable: true,
          points: [pos.x, pos.y],
          stroke: state.strokeColor,
          strokeWidth: state.brushSize,
          fill: hasFill ? state.fillColor : "transparent",
          closed: false,
          tension: 0.5,
          lineCap: "round",
          lineJoin: "round",
        };
        state.addElement(newLine);
        state.setIsDrawing(true);
        state.setCurrentDrawingId(id);
        return;
      }

      if (state.activeTool === "text") {
        const id = nanoid();
        const newText: TextElement = {
          id,
          type: "text",
          x: pos.x,
          y: pos.y,
          rotation: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          visible: true,
          draggable: true,
          text: "Double-click to edit",
          fontSize: state.fontSize,
          fontFamily: DEFAULT_FONT_FAMILY,
          fill: state.strokeColor,
          width: 200,
          align: "left",
        };
        state.addElement(newText);
        state.setSelectedIds([id]);
        state.setActiveTool("select");
        return;
      }

      // Shape tools
      const shapeTools = [
        "rectangle",
        "circle",
        "ellipse",
        "line",
        "arrow",
        "star",
        "triangle",
      ];
      if (shapeTools.includes(state.activeTool)) {
        const id = nanoid();
        state.setShapeStartPos(pos);
        state.setCurrentShapeId(id);
        state.setIsDrawing(true);

        let element: ReturnType<typeof createShapeElement>;
        element = createShapeElement(
          id,
          state.activeTool,
          pos,
          state.strokeColor,
          state.fillColor,
          state.brushSize
        );

        if (element) {
          state.addElement(element);
        }
        return;
      }

      // Select tool: clicking on empty area deselects
      if (state.activeTool === "select" || state.activeTool === "hand") {
        if (e.target === stage) {
          state.clearSelection();
        }
      }
    },
    []
  );

  const handleMouseMove = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
      const state = useCanvasStore.getState();
      const stage = e.target.getStage();
      if (!stage || !state.isDrawing) return;

      const pos = getRelativePos(stage);

      // Freehand drawing
      if (state.activeTool === "draw" && state.currentDrawingId) {
        state.appendPointsToElement(state.currentDrawingId, [pos.x, pos.y]);
        return;
      }

      // Shape dragging
      if (state.currentShapeId && state.shapeStartPos) {
        const start = state.shapeStartPos;
        const dx = pos.x - start.x;
        const dy = pos.y - start.y;

        updateShapeFromDrag(
          state.currentShapeId,
          state.activeTool,
          start,
          dx,
          dy,
          state.updateElement
        );
      }
    },
    []
  );

  const handleMouseUp = useCallback(() => {
    const state = useCanvasStore.getState();

    if (state.isDrawing) {
      // Close freehand path if fill is set
      if (state.currentDrawingId) {
        const el = state.elements.find(
          (e) => e.id === state.currentDrawingId
        );
        if (el && el.type === "freehand" && el.fill !== "transparent") {
          state.updateElement(state.currentDrawingId, { closed: true });
        }
      }

      // Check if shape is too small and remove it
      if (state.currentShapeId) {
        const el = state.elements.find(
          (e) => e.id === state.currentShapeId
        );
        if (el && isShapeTooSmall(el)) {
          // Undo the creation since it was too small (just a click)
          state.undo();
        }
      }

      state.setIsDrawing(false);
      state.setCurrentDrawingId(null);
      state.setShapeStartPos(null);
      state.setCurrentShapeId(null);
    }
  }, []);

  return { handleMouseDown, handleMouseMove, handleMouseUp };
}

function createShapeElement(
  id: string,
  tool: string,
  pos: { x: number; y: number },
  stroke: string,
  fill: string,
  strokeWidth: number
) {
  const base = {
    id,
    x: pos.x,
    y: pos.y,
    rotation: 0,
    scaleX: 1,
    scaleY: 1,
    opacity: 1,
    visible: true,
    draggable: true,
  };

  switch (tool) {
    case "rectangle":
      return {
        ...base,
        type: "rectangle" as const,
        width: 0,
        height: 0,
        fill,
        stroke,
        strokeWidth,
        cornerRadius: 0,
      } satisfies RectElement;
    case "circle":
      return {
        ...base,
        type: "circle" as const,
        radius: 0,
        fill,
        stroke,
        strokeWidth,
      } satisfies CircleElement;
    case "ellipse":
      return {
        ...base,
        type: "ellipse" as const,
        radiusX: 0,
        radiusY: 0,
        fill,
        stroke,
        strokeWidth,
      } satisfies EllipseElement;
    case "line":
      return {
        ...base,
        type: "line" as const,
        x: 0,
        y: 0,
        points: [pos.x, pos.y, pos.x, pos.y],
        stroke,
        strokeWidth,
      } satisfies LineElement;
    case "arrow":
      return {
        ...base,
        type: "arrow" as const,
        x: 0,
        y: 0,
        points: [pos.x, pos.y, pos.x, pos.y],
        stroke,
        strokeWidth,
        fill: stroke,
        pointerLength: 10,
        pointerWidth: 10,
      } satisfies ArrowElement;
    case "star":
      return {
        ...base,
        type: "star" as const,
        numPoints: 5,
        innerRadius: 0,
        outerRadius: 0,
        fill,
        stroke,
        strokeWidth,
      } satisfies StarElement;
    case "triangle":
      return {
        ...base,
        type: "triangle" as const,
        radius: 0,
        sides: 3 as const,
        fill,
        stroke,
        strokeWidth,
      } satisfies TriangleElement;
    default:
      return null;
  }
}

function updateShapeFromDrag(
  id: string,
  tool: string,
  start: { x: number; y: number },
  dx: number,
  dy: number,
  updateElement: (id: string, updates: Record<string, unknown>) => void
) {
  const dist = Math.sqrt(dx * dx + dy * dy);

  switch (tool) {
    case "rectangle":
      updateElement(id, {
        x: dx >= 0 ? start.x : start.x + dx,
        y: dy >= 0 ? start.y : start.y + dy,
        width: Math.abs(dx),
        height: Math.abs(dy),
      });
      break;
    case "circle":
      updateElement(id, { radius: dist });
      break;
    case "ellipse":
      updateElement(id, { radiusX: Math.abs(dx), radiusY: Math.abs(dy) });
      break;
    case "line":
      updateElement(id, {
        points: [start.x, start.y, start.x + dx, start.y + dy],
      });
      break;
    case "arrow":
      updateElement(id, {
        points: [start.x, start.y, start.x + dx, start.y + dy],
      });
      break;
    case "star":
      updateElement(id, { outerRadius: dist, innerRadius: dist * 0.4 });
      break;
    case "triangle":
      updateElement(id, { radius: dist });
      break;
  }
}

function isShapeTooSmall(el: CanvasElement): boolean {
  switch (el.type) {
    case "rectangle":
      return el.width < 3 && el.height < 3;
    case "circle":
      return el.radius < 3;
    case "star":
      return el.outerRadius < 3;
    case "triangle":
      return el.radius < 3;
    case "ellipse":
      return el.radiusX < 3 && el.radiusY < 3;
    case "line":
    case "arrow": {
      const pts = el.points;
      if (pts.length < 4) return true;
      const d = Math.sqrt(
        Math.pow(pts[2] - pts[0], 2) + Math.pow(pts[3] - pts[1], 2)
      );
      return d < 3;
    }
    default:
      return false;
  }
}
