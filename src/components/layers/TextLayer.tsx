"use client";

import { useCanvasStore } from "@/store/useCanvasStore";
import { TextElement } from "@/components/elements/TextElement";
import type { TextElement as TextElementType } from "@/store/types";

export function TextLayer() {
  const elements = useCanvasStore((s) => s.elements);
  const textElements = elements.filter(
    (el) => el.type === "text"
  ) as TextElementType[];

  return (
    <>
      {textElements.map((el) => (
        <TextElement key={el.id} element={el} />
      ))}
    </>
  );
}
