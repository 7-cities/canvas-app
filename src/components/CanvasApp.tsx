"use client";

import { useRef, useEffect } from "react";
import Konva from "konva";
import { Toolbar } from "./toolbar/Toolbar";
import { InfiniteCanvas } from "./InfiniteCanvas";
import { useAutoSave } from "@/hooks/useAutoSave";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";

export default function CanvasApp() {
  const stageRef = useRef<Konva.Stage>(null);

  useAutoSave();
  useKeyboardShortcuts();

  // Register service worker for PWA
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Service worker registration failed — not critical
      });
    }
  }, []);

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-gray-50">
      <Toolbar stageRef={stageRef} />
      <InfiniteCanvas stageRef={stageRef} />
    </div>
  );
}
