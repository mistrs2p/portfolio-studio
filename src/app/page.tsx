"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProjectStore, THEMES } from "@/store/useProjectStore";
import { Plus, Layers, Trash2, Clock, ChevronRight } from "lucide-react";
import type { ThemePreset } from "@/types";

export default function Dashboard() {
  const router = useRouter();
  const { projects, addProject, deleteProject } = useProjectStore();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    theme: "aurora" as ThemePreset,
  });

  const handleCreate = () => {
    if (!form.title.trim()) return;
    const id = addProject({
      title: form.title,
      description: form.description,
      theme: THEMES[form.theme],
    });
    setShowModal(false);
    setForm({ title: "", description: "", theme: "aurora" });
    router.push(`/projects/${id}`);
  };

  const themeColors: Record<string, string> = {
    aurora: "from-violet-600 to-cyan-500",
    neon: "from-pink-600 to-blue-500",
    minimal: "from-blue-500 to-orange-400",
    editorial: "from-red-800 to-amber-700",
    venture: "from-orange-500 to-teal-500",
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
            <Layers size={16} />
          </div>
          <span className="font-bold text-lg">Portfolio Studio</span>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 transition px-4 py-2 rounded-lg text-sm font-medium"
        >
          <Plus size={16} /> پروژه جدید
        </button>
      </header>

      {/* Main */}
      <main className="px-8 py-10 max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1">پروژه‌ها</h1>
          <p className="text-white/50 text-sm">{projects.length} پروژه</p>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-24 text-white/30">
            <Layers size={48} className="mx-auto mb-4 opacity-30" />
            <p>هنوز پروژه‌ای نساختی</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition group"
              >
                {/* Gradient header */}
                <div
                  className={`h-28 bg-gradient-to-br ${themeColors[project.theme.preset] || themeColors.aurora} opacity-80 relative`}
                >
                  <div className="absolute inset-0 flex items-center justify-center text-4xl">
                    {project.slides[0]?.type === "title"
                      ? (project.slides[0].content as { emoji: string }).emoji
                      : "📊"}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-1">{project.title}</h3>
                  <p className="text-white/50 text-sm mb-4 line-clamp-2">
                    {project.description || "بدون توضیح"}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-white/30 text-xs flex items-center gap-1">
                      <Clock size={12} /> {project.slides.length} اسلاید
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm("حذف شود؟")) deleteProject(project.id);
                        }}
                        className="p-2 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition"
                      >
                        <Trash2 size={14} />
                      </button>
                      <button
                        onClick={() => router.push(`/projects/${project.id}`)}
                        className="flex items-center gap-1 bg-white/10 hover:bg-white/20 transition px-3 py-1.5 rounded-lg text-xs"
                      >
                        باز کردن <ChevronRight size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* New Project Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-[#161b22] border border-white/10 rounded-2xl p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-5">پروژه جدید</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-white/60 mb-1 block">
                  نام پروژه *
                </label>
                <input
                  value={form.title}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, title: e.target.value }))
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-violet-500 transition"
                  placeholder="مثلاً: پورتفولیو شخصی"
                  autoFocus
                />
              </div>
              <div>
                <label className="text-sm text-white/60 mb-1 block">
                  توضیح
                </label>
                <input
                  value={form.description}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, description: e.target.value }))
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-violet-500 transition"
                  placeholder="اختیاری"
                />
              </div>
              <div>
                <label className="text-sm text-white/60 mb-2 block">تم</label>
                <div className="grid grid-cols-5 gap-2">
                  {Object.entries(themeColors).map(([key, grad]) => (
                    <button
                      key={key}
                      onClick={() =>
                        setForm((f) => ({ ...f, theme: key as ThemePreset }))
                      }
                      className={`h-10 rounded-lg bg-gradient-to-br ${grad} transition ring-2 ${form.theme === key ? "ring-white" : "ring-transparent"}`}
                      title={key}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 bg-white/5 hover:bg-white/10 transition py-2 rounded-lg text-sm"
              >
                انصراف
              </button>
              <button
                onClick={handleCreate}
                className="flex-1 bg-violet-600 hover:bg-violet-500 transition py-2 rounded-lg text-sm font-medium"
              >
                ساخت پروژه
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
