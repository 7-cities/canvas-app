"use client";

import { Image } from "react-konva";
import useImage from "use-image";
import Konva from "konva";
import type { ImageElement as ImageElementType } from "@/store/types";
import { useCanvasStore } from "@/store/useCanvasStore";

interface Props {
  element: ImageElementType;
}

export function ImageElement({ element }: Props) {
  const { setSelectedIds, updateElement, pushHistory, activeTool } =
    useCanvasStore();
  const [image] = useImage(element.src);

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
    <Image
      id={element.id}
      image={image}
      x={element.x}
      y={element.y}
      width={element.width}
      height={element.height}
      rotation={element.rotation}
      scaleX={element.scaleX}
      scaleY={element.scaleY}
      opacity={element.opacity}
      draggable={activeTool === "select"}
      onClick={handleClick}
      onTap={handleClick}
      onDragEnd={handleDragEnd}
      onTransformEnd={handleTransformEnd}
    />
  );
}
