import { useEffect, useRef } from "react";
import { useCanvasStore } from "@/store/useCanvasStore";
import { STORAGE_KEY } from "@/lib/constants";

export function useAutoSave() {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    useCanvasStore.getState().loadFromStorage();

    const unsub = useCanvasStore.subscribe((state) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        try {
          const data = state.getSerializableState();
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
          console.error("Failed to save canvas state:", e);
        }
      }, 300);
    });

    return () => {
      unsub();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);
}
