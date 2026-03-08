"use client";

import {
  FiMousePointer,
  FiMove,
  FiEdit3,
  FiSquare,
  FiCircle,
  FiMinus,
  FiArrowRight,
  FiStar,
  FiTriangle,
  FiType,
} from "react-icons/fi";
import { BsCircle } from "react-icons/bs";
import { ToolButton } from "./ToolButton";
import { ColorPicker } from "./ColorPicker";
import { BrushSizeSlider } from "./BrushSizeSlider";
import { UndoRedoButtons } from "@/components/ui/UndoRedoButtons";
import { ImageUploadButton } from "@/components/ui/ImageUploadButton";
import { ZoomControls } from "@/components/ui/ZoomControls";
import { ExportButton } from "@/components/ui/ExportButton";
import { useCanvasStore } from "@/store/useCanvasStore";
import type { ToolType } from "@/store/types";
import Konva from "konva";

interface Props {
  stageRef: React.RefObject<Konva.Stage | null>;
}

const tools: { tool: ToolType; icon: React.ReactNode; label: string }[] = [
  { tool: "select", icon: <FiMousePointer size={18} />, label: "Select (V)" },
  { tool: "hand", icon: <FiMove size={18} />, label: "Pan (H)" },
  { tool: "draw", icon: <FiEdit3 size={18} />, label: "Draw (D)" },
  { tool: "rectangle", icon: <FiSquare size={18} />, label: "Rectangle (R)" },
  { tool: "circle", icon: <FiCircle size={18} />, label: "Circle (C)" },
  { tool: "ellipse", icon: <BsCircle size={18} />, label: "Ellipse (E)" },
  { tool: "line", icon: <FiMinus size={18} />, label: "Line (L)" },
  { tool: "arrow", icon: <FiArrowRight size={18} />, label: "Arrow (A)" },
  { tool: "star", icon: <FiStar size={18} />, label: "Star (S)" },
  { tool: "triangle", icon: <FiTriangle size={18} />, label: "Triangle (T)" },
  { tool: "text", icon: <FiType size={18} />, label: "Text (X)" },
];

export function Toolbar({ stageRef }: Props) {
  const {
    activeTool,
    setActiveTool,
    strokeColor,
    setStrokeColor,
    fillColor,
    setFillColor,
    brushSize,
    setBrushSize,
    fontSize,
    setFontSize,
  } = useCanvasStore();

  return (
    <div className="fixed left-3 top-1/2 -translate-y-1/2 z-10 bg-white rounded-2xl shadow-lg border border-gray-200 p-2 flex flex-col gap-1 items-center">
      {/* Tools */}
      {tools.map(({ tool, icon, label }) => (
        <ToolButton
          key={tool}
          icon={icon}
          label={label}
          isActive={activeTool === tool}
          onClick={() => setActiveTool(tool)}
        />
      ))}

      <div className="w-8 h-px bg-gray-200 my-1" />

      {/* Image upload */}
      <ImageUploadButton />

      <div className="w-8 h-px bg-gray-200 my-1" />

      {/* Colors */}
      <ColorPicker label="Stroke" color={strokeColor} onChange={setStrokeColor} />
      <ColorPicker label="Fill" color={fillColor} onChange={setFillColor} allowNone />

      <div className="w-8 h-px bg-gray-200 my-1" />

      {/* Brush size (visible when drawing or shape tool active) */}
      <BrushSizeSlider size={brushSize} onChange={setBrushSize} />

      {/* Font size (visible when text tool active) */}
      {activeTool === "text" && (
        <div className="flex flex-col items-center gap-1 px-1">
          <span className="text-[10px] text-gray-500 uppercase tracking-wider">
            Font
          </span>
          <input
            type="number"
            min={8}
            max={120}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="w-12 text-center text-xs border border-gray-300 rounded px-1 py-0.5"
          />
        </div>
      )}

      <div className="w-8 h-px bg-gray-200 my-1" />

      {/* Undo/Redo */}
      <UndoRedoButtons />

      <div className="w-8 h-px bg-gray-200 my-1" />

      {/* Zoom */}
      <ZoomControls />

      <div className="w-8 h-px bg-gray-200 my-1" />

      {/* Export */}
      <ExportButton stageRef={stageRef} />
    </div>
  );
}
