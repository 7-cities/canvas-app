"use client";

import { useCanvasStore } from "@/store/useCanvasStore";
import { ShapeElement } from "@/components/elements/ShapeElement";
import type {
  RectElement,
  CircleElement,
  EllipseElement,
  LineElement,
  ArrowElement,
  StarElement,
  TriangleElement,
} from "@/store/types";

const SHAPE_TYPES = [
  "rectangle",
  "circle",
  "ellipse",
  "line",
  "arrow",
  "star",
  "triangle",
];

type ShapeType =
  | RectElement
  | CircleElement
  | EllipseElement
  | LineElement
  | ArrowElement
  | StarElement
  | TriangleElement;

export function ShapesLayer() {
  const elements = useCanvasStore((s) => s.elements);
  const shapeElements = elements.filter((el) =>
    SHAPE_TYPES.includes(el.type)
  ) as ShapeType[];

  return (
    <>
      {shapeElements.map((el) => (
        <ShapeElement key={el.id} element={el} />
      ))}
    </>
  );
}
