"use client";

import { Line } from "react-konva";
import type { FreehandElement } from "@/store/types";
import { useCanvasStore } from "@/store/useCanvasStore";
import Konva from "konva";

interface Props {
  element: FreehandElement;
}

export function FreehandLine({ element }: Props) {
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

  return (
    <Line
      id={element.id}
      x={element.x}
      y={element.y}
      points={element.points}
      stroke={element.stroke}
      strokeWidth={element.strokeWidth}
      fill={element.fill !== "transparent" ? element.fill : undefined}
      closed={element.closed}
      tension={element.tension}
      lineCap={element.lineCap}
      lineJoin={element.lineJoin}
      rotation={element.rotation}
      scaleX={element.scaleX}
      scaleY={element.scaleY}
      opacity={element.opacity}
      draggable={activeTool === "select"}
      onClick={handleClick}
      onTap={handleClick}
      onDragEnd={handleDragEnd}
      onTransformEnd={handleTransformEnd}
      hitStrokeWidth={Math.max(element.strokeWidth, 10)}
    />
  );
}
