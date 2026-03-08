"use client";

import { FiZoomIn, FiZoomOut } from "react-icons/fi";
import { useCanvasStore } from "@/store/useCanvasStore";
import { ZOOM_MIN, ZOOM_MAX, ZOOM_STEP } from "@/lib/constants";

export function ZoomControls() {
  const { stageConfig, setStageConfig } = useCanvasStore();
  const zoomPercent = Math.round(stageConfig.scaleX * 100);

  const zoomIn = () => {
    const newScale = Math.min(stageConfig.scaleX * ZOOM_STEP * 2, ZOOM_MAX);
    setStageConfig({ scaleX: newScale, scaleY: newScale });
  };

  const zoomOut = () => {
    const newScale = Math.max(stageConfig.scaleX / (ZOOM_STEP * 2), ZOOM_MIN);
    setStageConfig({ scaleX: newScale, scaleY: newScale });
  };

  const resetZoom = () => {
    setStageConfig({ scaleX: 1, scaleY: 1, x: 0, y: 0 });
  };

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={zoomOut}
        title="Zoom Out"
        className="flex items-center justify-center w-8 h-8 rounded text-gray-600 hover:bg-gray-100 transition-colors"
      >
        <FiZoomOut size={14} />
      </button>
      <button
        onClick={resetZoom}
        title="Reset Zoom"
        className="text-xs text-gray-600 hover:text-gray-900 px-1 min-w-[40px] text-center"
      >
        {zoomPercent}%
      </button>
      <button
        onClick={zoomIn}
        title="Zoom In"
        className="flex items-center justify-center w-8 h-8 rounded text-gray-600 hover:bg-gray-100 transition-colors"
      >
        <FiZoomIn size={14} />
      </button>
    </div>
  );
}
