"use client";
import { useParams, useRouter } from "next/navigation";
import { useProjectStore } from "@/store/useProjectStore";
import { useEditorStore } from "@/store/useEditorStore";
import SlideList from "@/components/editor/SlideList";
import SlideCanvas from "@/components/editor/SlideCanvas";
import PropertiesPanel from "@/components/editor/PropertiesPanel";
import Toolbar from "@/components/editor/Toolbar";
import PreviewModal from "@/components/editor/PreviewModal";
import ExportModal from "@/components/editor/ExportModal";
import { ArrowRight } from "lucide-react";

export default function EditorPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const project = useProjectStore((s) => s.getProject(id));
  const { isPreviewOpen, isExportOpen } = useEditorStore();

  if (!project)
    return (
      <div className="min-h-screen bg-[#0d1117] text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/50 mb-4">پروژه پیدا نشد</p>
          <button
            onClick={() => router.push("/")}
            className="text-violet-400 hover:text-violet-300 flex items-center gap-1 mx-auto"
          >
            <ArrowRight size={16} /> بازگشت به داشبورد
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#0d1117] text-white flex flex-col">
      <Toolbar project={project} />
      <div className="flex flex-1 overflow-hidden">
        <SlideList project={project} />
        <SlideCanvas project={project} />
        <PropertiesPanel project={project} />
      </div>
      {isPreviewOpen && <PreviewModal project={project} />}
      {isExportOpen && <ExportModal project={project} />}
    </div>
  );
}
