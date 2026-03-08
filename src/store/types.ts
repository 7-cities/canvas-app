export type ToolType =
  | "select"
  | "hand"
  | "draw"
  | "rectangle"
  | "circle"
  | "ellipse"
  | "line"
  | "arrow"
  | "star"
  | "triangle"
  | "text"
  | "image";

export interface BaseElement {
  id: string;
  type: string;
  x: number;
  y: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
  visible: boolean;
  draggable: boolean;
}

export interface FreehandElement extends BaseElement {
  type: "freehand";
  points: number[];
  stroke: string;
  strokeWidth: number;
  fill: string;
  closed: boolean;
  tension: number;
  lineCap: "round";
  lineJoin: "round";
}

export interface RectElement extends BaseElement {
  type: "rectangle";
  width: number;
  height: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
  cornerRadius: number;
}

export interface CircleElement extends BaseElement {
  type: "circle";
  radius: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
}

export interface EllipseElement extends BaseElement {
  type: "ellipse";
  radiusX: number;
  radiusY: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
}

export interface LineElement extends BaseElement {
  type: "line";
  points: number[];
  stroke: string;
  strokeWidth: number;
}

export interface ArrowElement extends BaseElement {
  type: "arrow";
  points: number[];
  stroke: string;
  strokeWidth: number;
  fill: string;
  pointerLength: number;
  pointerWidth: number;
}

export interface StarElement extends BaseElement {
  type: "star";
  numPoints: number;
  innerRadius: number;
  outerRadius: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
}

export interface TriangleElement extends BaseElement {
  type: "triangle";
  radius: number;
  sides: 3;
  fill: string;
  stroke: string;
  strokeWidth: number;
}

export interface TextElement extends BaseElement {
  type: "text";
  text: string;
  fontSize: number;
  fontFamily: string;
  fill: string;
  width: number;
  align: string;
}

export interface ImageElement extends BaseElement {
  type: "image";
  src: string;
  width: number;
  height: number;
}

export type CanvasElement =
  | FreehandElement
  | RectElement
  | CircleElement
  | EllipseElement
  | LineElement
  | ArrowElement
  | StarElement
  | TriangleElement
  | TextElement
  | ImageElement;

export interface HistoryEntry {
  elements: CanvasElement[];
}

export interface StageConfig {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
}
