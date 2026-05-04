"use client";
import { useState } from "react";
import { useEditorStore } from "@/store/useEditorStore";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type {
  Project,
  Slide,
  TitleContent,
  BulletsContent,
  StatsContent,
  CardsContent,
  TimelineContent,
} from "@/types";

export default function PreviewModal({ project }: { project: Project }) {
  const { setPreviewOpen } = useEditorStore();
  const sorted = [...project.slides].sort((a, b) => a.order - b.order);
  const [current, setCurrent] = useState(0);
  const slide = sorted[current];
  const isDark =
    project.theme.bgColor.startsWith("#0") ||
    project.theme.bgColor.startsWith("#1");
  const tc = isDark ? "text-white" : "text-gray-900";
  const mc = isDark ? "text-white/60" : "text-gray-500";

  const renderContent = (s: Slide) => {
    switch (s.type) {
      case "title": {
        const c = s.content as TitleContent;
        return (
          <div className="flex flex-col items-center justify-center h-full text-center gap-4">
            <div className="text-7xl">{c.emoji}</div>
            <h1
              className={`text-4xl font-black ${tc}`}
              style={{
                fontFamily: project.theme.fontDisplay,
                background: `linear-gradient(135deg,${project.theme.accentColor},${project.theme.accentColor2})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {c.title}
            </h1>
            <p className={`text-xl ${mc}`}>{c.subtitle}</p>
          </div>
        );
      }
      case "bullets": {
        const c = s.content as BulletsContent;
        return (
          <div className="p-10 h-full">
            <h2
              className={`text-3xl font-bold ${tc} mb-6`}
              style={{ fontFamily: project.theme.fontDisplay }}
            >
              {c.heading}
            </h2>
            <ul className="space-y-3">
              {c.bullets.map((b, i) => (
                <li key={i} className={`flex items-start gap-3 ${tc} text-lg`}>
                  <span
                    className="w-2 h-2 rounded-full mt-2 shrink-0"
                    style={{ background: project.theme.accentColor }}
                  />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        );
      }
      case "stats": {
        const c = s.content as StatsContent;
        return (
          <div className="p-10 h-full">
            <h2
              className={`text-3xl font-bold ${tc} mb-8 text-center`}
              style={{ fontFamily: project.theme.fontDisplay }}
            >
              {c.heading}
            </h2>
            <div className={`grid grid-cols-${c.stats.length} gap-4`}>
              {c.stats.map((st, i) => (
                <div
                  key={i}
                  className="text-center p-6 rounded-2xl"
                  style={{
                    background: isDark
                      ? "rgba(255,255,255,0.06)"
                      : "rgba(0,0,0,0.05)",
                  }}
                >
                  <div
                    className="text-5xl font-black"
                    style={{ color: project.theme.accentColor }}
                  >
                    {st.value}
                    {st.suffix}
                  </div>
                  <div className={`text-sm mt-2 ${mc}`}>{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        );
      }
      case "cards": {
        const c = s.content as CardsContent;
        return (
          <div className="p-10 h-full">
            <h2
              className={`text-3xl font-bold ${tc} mb-6`}
              style={{ fontFamily: project.theme.fontDisplay }}
            >
              {c.heading}
            </h2>
            <div
              className={`grid grid-cols-${Math.min(c.cards.length, 3)} gap-4`}
            >
              {c.cards.map((card, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl"
                  style={{
                    background: isDark
                      ? "rgba(255,255,255,0.06)"
                      : "rgba(0,0,0,0.05)",
                  }}
                >
                  <div className="text-3xl mb-2">{card.emoji}</div>
                  <div className={`font-semibold ${tc}`}>{card.title}</div>
                  <div className={`text-sm mt-1 ${mc}`}>{card.description}</div>
                </div>
              ))}
            </div>
          </div>
        );
      }
      case "timeline": {
        const c = s.content as TimelineContent;
        return (
          <div className="p-10 h-full">
            <h2
              className={`text-3xl font-bold ${tc} mb-6`}
              style={{ fontFamily: project.theme.fontDisplay }}
            >
              {c.heading}
            </h2>
            <div className="space-y-5">
              {c.items.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className="w-3 h-3 rounded-full mt-1"
                      style={{ background: project.theme.accentColor }}
                    />
                    {i < c.items.length - 1 && (
                      <div
                        className="w-0.5 flex-1 mt-1"
                        style={{ background: `${project.theme.accentColor}30` }}
                      />
                    )}
                  </div>
                  <div>
                    <span
                      className="text-xs font-mono"
                      style={{ color: project.theme.accentColor }}
                    >
                      {item.date}
                    </span>
                    <div className={`font-semibold ${tc}`}>{item.title}</div>
                    <div className={`text-sm ${mc}`}>{item.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center gap-4 p-8">
      <div className="flex items-center justify-between w-full max-w-4xl">
        <span className="text-white/50 text-sm">
          {current + 1} / {sorted.length}
        </span>
        <button
          onClick={() => setPreviewOpen(false)}
          className="p-2 hover:bg-white/10 rounded-lg transition text-white"
        >
          <X size={18} />
        </button>
      </div>
      <div
        className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl relative"
        style={{ background: project.theme.bgColor }}
      >
        {slide && renderContent(slide)}
      </div>
      <div className="flex gap-4">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-30 transition rounded-lg text-white text-sm"
        >
          <ChevronRight size={16} /> قبلی
        </button>
        <button
          onClick={() => setCurrent((c) => Math.min(sorted.length - 1, c + 1))}
          disabled={current === sorted.length - 1}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-30 transition rounded-lg text-white text-sm"
        >
          بعدی <ChevronLeft size={16} />
        </button>
      </div>
    </div>
  );
}
