import { create } from "zustand";
import type {
  CanvasElement,
  ToolType,
  HistoryEntry,
  StageConfig,
} from "./types";
import {
  DEFAULT_STROKE,
  DEFAULT_FILL,
  DEFAULT_BRUSH_SIZE,
  DEFAULT_FONT_SIZE,
  MAX_HISTORY,
  STORAGE_KEY,
} from "@/lib/constants";

interface CanvasState {
  elements: CanvasElement[];
  activeTool: ToolType;
  strokeColor: string;
  fillColor: string;
  brushSize: number;
  fontSize: number;
  selectedIds: string[];
  stageConfig: StageConfig;
  history: HistoryEntry[];
  historyIndex: number;
  isDrawing: boolean;
  currentDrawingId: string | null;

  // Shape creation transient state
  shapeStartPos: { x: number; y: number } | null;
  currentShapeId: string | null;

  setActiveTool: (tool: ToolType) => void;
  setStrokeColor: (color: string) => void;
  setFillColor: (color: string) => void;
  setBrushSize: (size: number) => void;
  setFontSize: (size: number) => void;

  addElement: (element: CanvasElement) => void;
  updateElement: (id: string, updates: Partial<CanvasElement>) => void;
  deleteElements: (ids: string[]) => void;

  setSelectedIds: (ids: string[]) => void;
  clearSelection: () => void;

  setStageConfig: (config: Partial<StageConfig>) => void;

  setIsDrawing: (val: boolean) => void;
  setCurrentDrawingId: (id: string | null) => void;
  appendPointsToElement: (id: string, newPoints: number[]) => void;

  setShapeStartPos: (pos: { x: number; y: number } | null) => void;
  setCurrentShapeId: (id: string | null) => void;

  pushHistory: () => void;
  undo: () => void;
  redo: () => void;

  loadFromStorage: () => void;
  getSerializableState: () => {
    elements: CanvasElement[];
    stageConfig: StageConfig;
  };
}

export const useCanvasStore = create<CanvasState>()((set, get) => ({
  elements: [],
  activeTool: "select",
  strokeColor: DEFAULT_STROKE,
  fillColor: DEFAULT_FILL,
  brushSize: DEFAULT_BRUSH_SIZE,
  fontSize: DEFAULT_FONT_SIZE,
  selectedIds: [],
  stageConfig: { x: 0, y: 0, scaleX: 1, scaleY: 1 },
  history: [],
  historyIndex: -1,
  isDrawing: false,
  currentDrawingId: null,
  shapeStartPos: null,
  currentShapeId: null,

  setActiveTool: (tool) => set({ activeTool: tool, selectedIds: [] }),
  setStrokeColor: (color) => set({ strokeColor: color }),
  setFillColor: (color) => set({ fillColor: color }),
  setBrushSize: (size) => set({ brushSize: size }),
  setFontSize: (size) => set({ fontSize: size }),

  addElement: (element) => {
    const state = get();
    state.pushHistory();
    set({ elements: [...state.elements, element] });
  },

  updateElement: (id, updates) => {
    set((state) => ({
      elements: state.elements.map((el) =>
        el.id === id ? ({ ...el, ...updates } as CanvasElement) : el
      ),
    }));
  },

  deleteElements: (ids) => {
    const state = get();
    state.pushHistory();
    set({
      elements: state.elements.filter((el) => !ids.includes(el.id)),
      selectedIds: [],
    });
  },

  appendPointsToElement: (id, newPoints) => {
    set((state) => ({
      elements: state.elements.map((el) =>
        el.id === id && "points" in el
          ? ({
              ...el,
              points: [...(el as { points: number[] }).points, ...newPoints],
            } as CanvasElement)
          : el
      ),
    }));
  },

  setSelectedIds: (ids) => set({ selectedIds: ids }),
  clearSelection: () => set({ selectedIds: [] }),

  setStageConfig: (config) =>
    set((state) => ({ stageConfig: { ...state.stageConfig, ...config } })),

  setIsDrawing: (val) => set({ isDrawing: val }),
  setCurrentDrawingId: (id) => set({ currentDrawingId: id }),
  setShapeStartPos: (pos) => set({ shapeStartPos: pos }),
  setCurrentShapeId: (id) => set({ currentShapeId: id }),

  pushHistory: () => {
    const { elements, history, historyIndex } = get();
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push({ elements: JSON.parse(JSON.stringify(elements)) });
    if (newHistory.length > MAX_HISTORY) newHistory.shift();
    set({ history: newHistory, historyIndex: newHistory.length - 1 });
  },

  undo: () => {
    const { historyIndex, history } = get();
    if (historyIndex < 0) return;
    const entry = history[historyIndex];
    set({
      elements: JSON.parse(JSON.stringify(entry.elements)),
      historyIndex: historyIndex - 1,
      selectedIds: [],
    });
  },

  redo: () => {
    const { historyIndex, history } = get();
    if (historyIndex >= history.length - 1) return;
    const entry = history[historyIndex + 1];
    set({
      elements: JSON.parse(JSON.stringify(entry.elements)),
      historyIndex: historyIndex + 1,
      selectedIds: [],
    });
  },

  loadFromStorage: () => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        set({
          elements: parsed.elements || [],
          stageConfig: parsed.stageConfig || {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
          },
        });
      }
    } catch (e) {
      console.error("Failed to load canvas state:", e);
    }
  },

  getSerializableState: () => {
    const { elements, stageConfig } = get();
    return { elements, stageConfig };
  },
}));
