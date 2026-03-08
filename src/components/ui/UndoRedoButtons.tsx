"use client";

import { FiRotateCcw, FiRotateCw } from "react-icons/fi";
import { useCanvasStore } from "@/store/useCanvasStore";

export function UndoRedoButtons() {
  const { undo, redo, historyIndex, history } = useCanvasStore();
  const canUndo = historyIndex >= 0;
  const canRedo = historyIndex < history.length - 1;

  return (
    <div className="flex gap-1">
      <button
        onClick={undo}
        disabled={!canUndo}
        title="Undo (Ctrl+Z)"
        className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
          canUndo
            ? "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
            : "text-gray-300 cursor-not-allowed"
        }`}
      >
        <FiRotateCcw size={16} />
      </button>
      <button
        onClick={redo}
        disabled={!canRedo}
        title="Redo (Ctrl+Shift+Z)"
        className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
          canRedo
            ? "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
            : "text-gray-300 cursor-not-allowed"
        }`}
      >
        <FiRotateCw size={16} />
      </button>
    </div>
  );
}
