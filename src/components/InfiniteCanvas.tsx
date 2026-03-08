"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { Stage, Layer } from "react-konva";
import Konva from "konva";
import { useCanvasStore } from "@/store/useCanvasStore";
import { useCanvasEvents } from "@/hooks/useCanvasEvents";
import { DrawingLayer } from "./layers/DrawingLayer";
import { ShapesLayer } from "./layers/ShapesLayer";
import { TextLayer } from "./layers/TextLayer";
import { ImageLayer } from "./layers/ImageLayer";
import { TransformerComponent } from "./elements/TransformerComponent";
import { ZOOM_MIN, ZOOM_MAX, ZOOM_STEP } from "@/lib/constants";

interface Props {
  stageRef: React.RefObject<Konva.Stage | null>;
}

export function InfiniteCanvas({ stageRef }: Props) {
  const { stageConfig, setStageConfig, activeTool } = useCanvasStore();
  const { handleMouseDown, handleMouseMove, handleMouseUp } =
    useCanvasEvents();
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const updateSize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const handleWheel = useCallback(
    (e: Konva.KonvaEventObject<WheelEvent>) => {
      e.evt.preventDefault();
      const stage = e.target.getStage();
      if (!stage) return;

      const oldScale = stage.scaleX();
      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      const mousePointTo = {
        x: (pointer.x - stage.x()) / oldScale,
        y: (pointer.y - stage.y()) / oldScale,
      };

      const direction = e.evt.deltaY > 0 ? -1 : 1;
      let newScale =
        direction > 0 ? oldScale * ZOOM_STEP : oldScale / ZOOM_STEP;
      newScale = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, newScale));

      setStageConfig({
        scaleX: newScale,
        scaleY: newScale,
        x: pointer.x - mousePointTo.x * newScale,
        y: pointer.y - mousePointTo.y * newScale,
      });
    },
    [setStageConfig]
  );

  const handleDragEnd = useCallback(
    (e: Konva.KonvaEventObject<DragEvent>) => {
      if (e.target === e.target.getStage()) {
        setStageConfig({ x: e.target.x(), y: e.target.y() });
      }
    },
    [setStageConfig]
  );

  const isDraggable = activeTool === "select" || activeTool === "hand";

  const getCursor = () => {
    switch (activeTool) {
      case "hand":
        return "grab";
      case "draw":
        return "crosshair";
      case "text":
        return "text";
      case "select":
        return "default";
      default:
        return "crosshair";
    }
  };

  return (
    <div style={{ cursor: getCursor() }} className="w-full h-full">
      <Stage
        ref={stageRef}
        width={dimensions.width}
        height={dimensions.height}
        draggable={isDraggable}
        scaleX={stageConfig.scaleX}
        scaleY={stageConfig.scaleY}
        x={stageConfig.x}
        y={stageConfig.y}
        onWheel={handleWheel}
        onDragEnd={handleDragEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchMove={handleMouseMove}
        onTouchEnd={handleMouseUp}
      >
        <Layer>
          <DrawingLayer />
          <ShapesLayer />
          <TextLayer />
          <ImageLayer />
        </Layer>
        <Layer>
          <TransformerComponent />
        </Layer>
      </Stage>
    </div>
  );
}
