"use client";
import { useRouter } from "next/navigation";
import { useEditorStore } from "@/store/useEditorStore";
import { ArrowRight, Play, Download, Layers } from "lucide-react";
import type { Project } from "@/types";

export default function Toolbar({ project }: { project: Project }) {
  const router = useRouter();
  const { setPreviewOpen, setExportOpen } = useEditorStore();

  return (
    <header className="h-14 bg-[#161b22] border-b border-white/10 flex items-center px-4 gap-4">
      <button
        onClick={() => router.push("/")}
        className="p-2 hover:bg-white/5 rounded-lg transition"
      >
        <ArrowRight size={16} />
      </button>
      <div className="flex items-center gap-2">
        <Layers size={16} className="text-violet-400" />
        <span className="font-medium text-sm">{project.title}</span>
        <span className="text-white/30 text-xs">
          ({project.slides.length} اسلاید)
        </span>
      </div>
      <div className="flex-1" />
      <button
        onClick={() => setPreviewOpen(true)}
        className="flex items-center gap-2 bg-white/5 hover:bg-white/10 transition px-3 py-1.5 rounded-lg text-sm"
      >
        <Play size={14} /> پیش‌نمایش
      </button>
      <button
        onClick={() => setExportOpen(true)}
        className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 transition px-3 py-1.5 rounded-lg text-sm font-medium"
      >
        <Download size={14} /> خروجی
      </button>
    </header>
  );
}
