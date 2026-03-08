"use client";

import { useCanvasStore } from "@/store/useCanvasStore";
import { ImageElement } from "@/components/elements/ImageElement";
import type { ImageElement as ImageElementType } from "@/store/types";

export function ImageLayer() {
  const elements = useCanvasStore((s) => s.elements);
  const imageElements = elements.filter(
    (el) => el.type === "image"
  ) as ImageElementType[];

  return (
    <>
      {imageElements.map((el) => (
        <ImageElement key={el.id} element={el} />
      ))}
    </>
  );
}
