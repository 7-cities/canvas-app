"use client";

import { useRef, useState, useEffect } from "react";
import { Text } from "react-konva";
import { Html } from "react-konva-utils";
import Konva from "konva";
import type { TextElement as TextElementType } from "@/store/types";
import { useCanvasStore } from "@/store/useCanvasStore";

interface Props {
  element: TextElementType;
}

export function TextElement({ element }: Props) {
  const { setSelectedIds, updateElement, pushHistory, activeTool } =
    useCanvasStore();
  const textRef = useRef<Konva.Text>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(element.text);

  useEffect(() => {
    setEditText(element.text);
  }, [element.text]);

  const handleClick = (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
    if (activeTool !== "select") return;
    e.cancelBubble = true;
    setSelectedIds([element.id]);
  };

  const handleDblClick = () => {
    if (activeTool !== "select") return;
    setIsEditing(true);
    setEditText(element.text);
  };

  const handleFinishEdit = () => {
    setIsEditing(false);
    if (editText !== element.text) {
      pushHistory();
      updateElement(element.id, { text: editText });
    }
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
    <>
      <Text
        ref={textRef}
        id={element.id}
        x={element.x}
        y={element.y}
        text={element.text}
        fontSize={element.fontSize}
        fontFamily={element.fontFamily}
        fill={element.fill}
        width={element.width}
        align={element.align}
        rotation={element.rotation}
        scaleX={element.scaleX}
        scaleY={element.scaleY}
        opacity={element.opacity}
        draggable={activeTool === "select" && !isEditing}
        visible={!isEditing}
        onClick={handleClick}
        onTap={handleClick}
        onDblClick={handleDblClick}
        onDblTap={handleDblClick}
        onDragEnd={handleDragEnd}
        onTransformEnd={handleTransformEnd}
      />
      {isEditing && (
        <Html
          groupProps={{ x: element.x, y: element.y }}
          divProps={{ style: { opacity: 1 } }}
        >
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleFinishEdit}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                handleFinishEdit();
              }
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleFinishEdit();
              }
            }}
            style={{
              fontSize: `${element.fontSize}px`,
              fontFamily: element.fontFamily,
              color: element.fill,
              border: "2px solid #0096FF",
              borderRadius: "2px",
              padding: "0",
              margin: "0",
              background: "rgba(255,255,255,0.9)",
              outline: "none",
              resize: "none",
              width: `${element.width}px`,
              minHeight: `${element.fontSize + 10}px`,
              overflow: "hidden",
              lineHeight: "1.2",
              transformOrigin: "left top",
            }}
            autoFocus
          />
        </Html>
      )}
    </>
  );
}
