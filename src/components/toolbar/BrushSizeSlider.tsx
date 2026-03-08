"use client";

interface Props {
  size: number;
  onChange: (size: number) => void;
}

export function BrushSizeSlider({ size, onChange }: Props) {
  return (
    <div className="flex flex-col items-center gap-1 px-1">
      <span className="text-[10px] text-gray-500 uppercase tracking-wider">
        Size
      </span>
      <input
        type="range"
        min={1}
        max={50}
        value={size}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-blue-500"
        style={{ writingMode: "horizontal-tb" }}
      />
      <span className="text-xs text-gray-600">{size}px</span>
    </div>
  );
}
