"use client";

interface Props {
  label: string;
  color: string;
  onChange: (color: string) => void;
  allowNone?: boolean;
}

export function ColorPicker({ label, color, onChange, allowNone }: Props) {
  const isNone = color === "transparent";

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-[10px] text-gray-500 uppercase tracking-wider">
        {label}
      </span>
      <div className="flex items-center gap-1">
        <div className="relative">
          <input
            type="color"
            value={isNone ? "#ffffff" : color}
            onChange={(e) => onChange(e.target.value)}
            className={`w-8 h-8 rounded cursor-pointer border border-gray-300 bg-transparent ${
              isNone ? "opacity-40" : ""
            }`}
            style={{ padding: 0 }}
          />
        </div>
        {allowNone && (
          <button
            onClick={() => onChange("transparent")}
            title={isNone ? "No fill (active)" : "Remove fill"}
            className={`w-5 h-5 rounded border flex items-center justify-center text-[10px] font-bold transition-colors ${
              isNone
                ? "border-blue-500 bg-blue-50 text-blue-500"
                : "border-gray-300 text-gray-400 hover:border-gray-400 hover:text-gray-600"
            }`}
          >
            ∅
          </button>
        )}
      </div>
    </div>
  );
}
