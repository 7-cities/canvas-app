import { useEffect } from "react";
import { useCanvasStore } from "@/store/useCanvasStore";

export function useKeyboardShortcuts() {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const state = useCanvasStore.getState();
      const target = e.target as HTMLElement;

      // Don't intercept when typing in inputs/textareas
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      // Undo: Ctrl+Z
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        state.undo();
      }

      // Redo: Ctrl+Shift+Z
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && e.shiftKey) {
        e.preventDefault();
        state.redo();
      }

      // Delete selected elements
      if (e.key === "Delete" || e.key === "Backspace") {
        if (state.selectedIds.length > 0) {
          e.preventDefault();
          state.deleteElements(state.selectedIds);
        }
      }

      // Escape: deselect and return to select tool
      if (e.key === "Escape") {
        state.clearSelection();
        state.setActiveTool("select");
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
}
