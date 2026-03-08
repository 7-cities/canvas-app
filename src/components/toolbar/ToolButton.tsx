"use client";

import type { ReactNode } from "react";

interface Props {
  icon: ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export function ToolButton({ icon, label, isActive, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
        isActive
          ? "bg-blue-500 text-white shadow-md"
          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
      }`}
    >
      {icon}
    </button>
  );
}
