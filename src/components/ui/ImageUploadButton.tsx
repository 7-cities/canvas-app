"use client";

import { useRef } from "react";
import { nanoid } from "nanoid";
import { FiImage } from "react-icons/fi";
import { useCanvasStore } from "@/store/useCanvasStore";
import type { ImageElement } from "@/store/types";

export function ImageUploadButton() {
  const inputRef = useRef<HTMLInputElement>(null);
  const { addElement, setActiveTool, setSelectedIds } = useCanvasStore();

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new window.Image();
      img.onload = () => {
        // Scale down large images to max 500px on longest side
        let w = img.width;
        let h = img.height;
        const maxSize = 500;
        if (w > maxSize || h > maxSize) {
          const ratio = Math.min(maxSize / w, maxSize / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }

        const id = nanoid();
        const newImage: ImageElement = {
          id,
          type: "image",
          x: 100,
          y: 100,
          rotation: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          visible: true,
          draggable: true,
          src: dataUrl,
          width: w,
          height: h,
        };
        addElement(newImage);
        setActiveTool("select");
        setSelectedIds([id]);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);

    // Reset input so the same file can be uploaded again
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleUpload}
        className="hidden"
      />
      <button
        onClick={() => inputRef.current?.click()}
        title="Upload Image"
        className="flex items-center justify-center w-10 h-10 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
      >
        <FiImage size={18} />
      </button>
    </>
  );
}
