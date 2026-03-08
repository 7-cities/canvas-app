"use client";

import { FiDownload } from "react-icons/fi";
import Konva from "konva";

interface Props {
  stageRef: React.RefObject<Konva.Stage | null>;
}

export function ExportButton({ stageRef }: Props) {
  const handleExport = () => {
    const stage = stageRef.current;
    if (!stage) return;

    // Create an offscreen canvas with white background
    const canvas = document.createElement("canvas");
    const pixelRatio = 2;
    canvas.width = stage.width() * pixelRatio;
    canvas.height = stage.height() * pixelRatio;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fill white background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw the stage on top
    const stageCanvas = stage.toCanvas({ pixelRatio });
    ctx.drawImage(stageCanvas, 0, 0);

    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = "canvas.png";
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={handleExport}
      title="Export as PNG"
      className="flex items-center justify-center w-10 h-10 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
    >
      <FiDownload size={18} />
    </button>
  );
}
