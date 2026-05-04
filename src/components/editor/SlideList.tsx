"use client";
import { useEditorStore } from "@/store/useEditorStore";
import { useProjectStore } from "@/store/useProjectStore";
import { Plus, Trash2, GripVertical } from "lucide-react";
import type { Project, SlideType } from "@/types";
import clsx from "clsx";

const SLIDE_TYPES: { type: SlideType; label: string; icon: string }[] = [
  { type: "title", label: "عنوان", icon: "🎯" },
  { type: "bullets", label: "نکات", icon: "📋" },
  { type: "stats", label: "آمار", icon: "📊" },
  { type: "cards", label: "کارت‌ها", icon: "🗂️" },
  { type: "timeline", label: "تایم‌لاین", icon: "📅" },
];

export default function SlideList({ project }: { project: Project }) {
  const { activeSlideId, setActiveSlide } = useEditorStore();
  const { addSlide, deleteSlide } = useProjectStore();
  const sorted = [...project.slides].sort((a, b) => a.order - b.order);

  return (
    <aside className="w-56 bg-[#161b22] border-r border-white/10 flex flex-col overflow-hidden">
      <div className="p-3 border-b border-white/10">
        <p className="text-xs text-white/40 mb-2">اضافه کردن اسلاید</p>
        <div className="grid grid-cols-5 gap-1">
          {SLIDE_TYPES.map(({ type, label, icon }) => (
            <button
              key={type}
              onClick={() => addSlide(project.id, type)}
              title={label}
              className="flex flex-col items-center gap-0.5 p-1.5 rounded-lg hover:bg-white/10 transition text-xs"
            >
              <span className="text-base">{icon}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {sorted.map((slide, index) => (
          <div
            key={slide.id}
            onClick={() => setActiveSlide(slide.id)}
            className={clsx(
              "flex items-center gap-2 p-2 rounded-lg cursor-pointer group transition",
              activeSlideId === slide.id
                ? "bg-violet-600/30 border border-violet-500/50"
                : "hover:bg-white/5 border border-transparent",
            )}
          >
            <GripVertical
              size={12}
              className="text-white/20 group-hover:text-white/40 shrink-0"
            />
            <span className="text-xs text-white/40 w-4 shrink-0">
              {index + 1}
            </span>
            <span className="text-sm flex-1 truncate">
              {SLIDE_TYPES.find((t) => t.type === slide.type)?.icon}{" "}
              {(slide.content as { title?: string; heading?: string }).title ||
                (slide.content as { heading?: string }).heading ||
                slide.type}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteSlide(project.id, slide.id);
              }}
              className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-red-400 transition"
            >
              <Trash2 size={11} />
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
}
