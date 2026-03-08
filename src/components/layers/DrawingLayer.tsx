"use client";

import { useCanvasStore } from "@/store/useCanvasStore";
import { FreehandLine } from "@/components/elements/FreehandLine";
import type { FreehandElement } from "@/store/types";

export function DrawingLayer() {
  const elements = useCanvasStore((s) => s.elements);
  const freehandElements = elements.filter(
    (el) => el.type === "freehand"
  ) as FreehandElement[];

  return (
    <>
      {freehandElements.map((el) => (
        <FreehandLine key={el.id} element={el} />
      ))}
    </>
  );
}
