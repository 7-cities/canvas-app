"use client";

import { useRef, useEffect } from "react";
import { Transformer } from "react-konva";
import Konva from "konva";
import { useCanvasStore } from "@/store/useCanvasStore";

export function TransformerComponent() {
  const trRef = useRef<Konva.Transformer>(null);
  const selectedIds = useCanvasStore((s) => s.selectedIds);

  useEffect(() => {
    const transformer = trRef.current;
    if (!transformer) return;

    const stage = transformer.getStage();
    if (!stage) return;

    const selectedNodes = selectedIds
      .map((id) => stage.findOne(`#${id}`))
      .filter(Boolean) as Konva.Node[];

    transformer.nodes(selectedNodes);
    transformer.getLayer()?.batchDraw();
  }, [selectedIds]);

  if (selectedIds.length === 0) return null;

  return (
    <Transformer
      ref={trRef}
      flipEnabled={false}
      boundBoxFunc={(oldBox, newBox) => {
        if (Math.abs(newBox.width) < 5 || Math.abs(newBox.height) < 5) {
          return oldBox;
        }
        return newBox;
      }}
      anchorCornerRadius={3}
      anchorStrokeColor="#0096FF"
      anchorFill="#ffffff"
      borderStroke="#0096FF"
      borderStrokeWidth={1}
    />
  );
}
