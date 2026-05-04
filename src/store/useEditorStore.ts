// این store برای UI state ادیتوره — persist نداره
import { create } from "zustand";

interface EditorStore {
  activeSlideId: string | null;
  setActiveSlide: (id: string | null) => void;
  isPreviewOpen: boolean;
  setPreviewOpen: (v: boolean) => void;
  isExportOpen: boolean;
  setExportOpen: (v: boolean) => void;
}

export const useEditorStore = create<EditorStore>()((set) => ({
  activeSlideId: null,
  setActiveSlide: (id) => set({ activeSlideId: id }),
  isPreviewOpen: false,
  setPreviewOpen: (v) => set({ isPreviewOpen: v }),
  isExportOpen: false,
  setExportOpen: (v) => set({ isExportOpen: v }),
}));
