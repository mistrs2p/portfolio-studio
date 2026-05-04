"use client";
import { useEditorStore } from "@/store/useEditorStore";
import { exportToHTML } from "@/lib/exporters/toHTML";
import { exportToCSV } from "@/lib/exporters/toCSV";
import { exportToMarkdown } from "@/lib/exporters/toMarkdown";
import { exportToReact } from "@/lib/exporters/toReact";
import { X, Download } from "lucide-react";
import type { Project } from "@/types";

const EXPORTS = [
  {
    id: "html",
    label: "HTML Slide",
    icon: "🎨",
    desc: "پرزنتیشن کامل با انیمیشن",
    ext: "html",
    fn: exportToHTML,
    mime: "text/html",
  },
  {
    id: "csv",
    label: "CSV",
    icon: "📊",
    desc: "داده‌های خام اسلایدها",
    ext: "csv",
    fn: exportToCSV,
    mime: "text/csv",
  },
  {
    id: "md",
    label: "Markdown",
    icon: "📝",
    desc: "محتوا به فرمت MD",
    ext: "md",
    fn: exportToMarkdown,
    mime: "text/markdown",
  },
  {
    id: "react",
    label: "React Component",
    icon: "⚛️",
    desc: "کامپوننت JSX آماده استفاده",
    ext: "tsx",
    fn: exportToReact,
    mime: "text/plain",
  },
];

export default function ExportModal({ project }: { project: Project }) {
  const { setExportOpen } = useEditorStore();

  const handleExport = (item: (typeof EXPORTS)[0]) => {
    const content = item.fn(project);
    const blob = new Blob([content], { type: item.mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${project.title.replace(/\s+/g, "-")}.${item.ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#161b22] border border-white/10 rounded-2xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold">خروجی گرفتن</h2>
          <button
            onClick={() => setExportOpen(false)}
            className="p-1.5 hover:bg-white/10 rounded-lg transition"
          >
            <X size={16} />
          </button>
        </div>
        <div className="space-y-2">
          {EXPORTS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleExport(item)}
              className="w-full flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-violet-500/50 rounded-xl transition text-right group"
            >
              <span className="text-2xl">{item.icon}</span>
              <div className="flex-1">
                <div className="font-medium text-sm">{item.label}</div>
                <div className="text-xs text-white/40">{item.desc}</div>
              </div>
              <Download
                size={14}
                className="text-white/20 group-hover:text-violet-400 transition"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
