"use client";

import { Rect, Circle, Ellipse, Line, Arrow, Star, RegularPolygon } from "react-konva";
import Konva from "konva";
import type {
  CanvasElement,
  RectElement,
  CircleElement,
  EllipseElement,
  LineElement,
  ArrowElement,
  StarElement,
  TriangleElement,
} from "@/store/types";
import { useCanvasStore } from "@/store/useCanvasStore";

interface Props {
  element:
    | RectElement
    | CircleElement
    | EllipseElement
    | LineElement
    | ArrowElement
    | StarElement
    | TriangleElement;
}

export function ShapeElement({ element }: Props) {
  const { setSelectedIds, updateElement, pushHistory, activeTool } =
    useCanvasStore();

  const handleClick = (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
    if (activeTool !== "select") return;
    e.cancelBubble = true;
    setSelectedIds([element.id]);
  };

  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    pushHistory();
    updateElement(element.id, {
      x: e.target.x(),
      y: e.target.y(),
    });
  };

  const handleTransformEnd = (e: Konva.KonvaEventObject<Event>) => {
    const node = e.target;
    pushHistory();
    updateElement(element.id, {
      x: node.x(),
      y: node.y(),
      rotation: node.rotation(),
      scaleX: node.scaleX(),
      scaleY: node.scaleY(),
    });
  };

  const commonProps = {
    id: element.id,
    x: element.x,
    y: element.y,
    rotation: element.rotation,
    scaleX: element.scaleX,
    scaleY: element.scaleY,
    opacity: element.opacity,
    draggable: activeTool === "select",
    onClick: handleClick,
    onTap: handleClick,
    onDragEnd: handleDragEnd,
    onTransformEnd: handleTransformEnd,
    stroke: "stroke" in element ? element.stroke : undefined,
    strokeWidth: "strokeWidth" in element ? element.strokeWidth : undefined,
    fill: "fill" in element ? element.fill : undefined,
  };

  switch (element.type) {
    case "rectangle": {
      const el = element as RectElement;
      return (
        <Rect
          {...commonProps}
          width={el.width}
          height={el.height}
          cornerRadius={el.cornerRadius}
        />
      );
    }
    case "circle": {
      const el = element as CircleElement;
      return <Circle {...commonProps} radius={el.radius} />;
    }
    case "ellipse": {
      const el = element as EllipseElement;
      return (
        <Ellipse {...commonProps} radiusX={el.radiusX} radiusY={el.radiusY} />
      );
    }
    case "line": {
      const el = element as LineElement;
      return (
        <Line
          {...commonProps}
          points={el.points}
          hitStrokeWidth={Math.max(el.strokeWidth, 10)}
        />
      );
    }
    case "arrow": {
      const el = element as ArrowElement;
      return (
        <Arrow
          {...commonProps}
          points={el.points}
          pointerLength={el.pointerLength}
          pointerWidth={el.pointerWidth}
          hitStrokeWidth={Math.max(el.strokeWidth, 10)}
        />
      );
    }
    case "star": {
      const el = element as StarElement;
      return (
        <Star
          {...commonProps}
          numPoints={el.numPoints}
          innerRadius={el.innerRadius}
          outerRadius={el.outerRadius}
        />
      );
    }
    case "triangle": {
      const el = element as TriangleElement;
      return (
        <RegularPolygon {...commonProps} sides={3} radius={el.radius} />
      );
    }
    default:
      return null;
  }
}
