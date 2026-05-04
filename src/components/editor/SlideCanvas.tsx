"use client";
import { useEditorStore } from "@/store/useEditorStore";
import type {
  Project,
  Slide,
  TitleContent,
  BulletsContent,
  StatsContent,
  CardsContent,
  TimelineContent,
} from "@/types";

function renderSlidePreview(slide: Slide, theme: Project["theme"]) {
  const isDark =
    theme.bgColor.startsWith("#0") || theme.bgColor.startsWith("#1");
  const textClass = isDark ? "text-white" : "text-gray-900";
  const mutedClass = isDark ? "text-white/60" : "text-gray-500";

  switch (slide.type) {
    case "title": {
      const c = slide.content as TitleContent;
      return (
        <div className="flex flex-col items-center justify-center h-full text-center gap-4">
          <div className="text-6xl">{c.emoji}</div>
          <h1
            className={`text-3xl font-bold ${textClass}`}
            style={{ fontFamily: theme.fontDisplay }}
          >
            {c.title}
          </h1>
          <p className={`text-lg ${mutedClass}`}>{c.subtitle}</p>
        </div>
      );
    }
    case "bullets": {
      const c = slide.content as BulletsContent;
      return (
        <div className="flex flex-col gap-4 p-8">
          <h2
            className={`text-2xl font-bold ${textClass}`}
            style={{ fontFamily: theme.fontDisplay }}
          >
            {c.heading}
          </h2>
          <ul className="space-y-3">
            {c.bullets.map((b, i) => (
              <li key={i} className={`flex items-start gap-3 ${textClass}`}>
                <span
                  className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                  style={{ background: theme.accentColor }}
                />
                {b}
              </li>
            ))}
          </ul>
        </div>
      );
    }
    case "stats": {
      const c = slide.content as StatsContent;
      return (
        <div className="flex flex-col gap-6 p-8">
          <h2
            className={`text-2xl font-bold ${textClass}`}
            style={{ fontFamily: theme.fontDisplay }}
          >
            {c.heading}
          </h2>
          <div className="grid grid-cols-3 gap-4">
            {c.stats.map((s, i) => (
              <div
                key={i}
                className="text-center p-4 rounded-xl"
                style={{
                  background: isDark
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(0,0,0,0.05)",
                }}
              >
                <div
                  className="text-3xl font-black"
                  style={{ color: theme.accentColor }}
                >
                  {s.value}
                  {s.suffix}
                </div>
                <div className={`text-sm ${mutedClass} mt-1`}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "cards": {
      const c = slide.content as CardsContent;
      return (
        <div className="flex flex-col gap-4 p-8">
          <h2
            className={`text-2xl font-bold ${textClass}`}
            style={{ fontFamily: theme.fontDisplay }}
          >
            {c.heading}
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {c.cards.map((card, i) => (
              <div
                key={i}
                className="p-4 rounded-xl"
                style={{
                  background: isDark
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(0,0,0,0.05)",
                }}
              >
                <div className="text-2xl mb-2">{card.emoji}</div>
                <div className={`font-semibold text-sm ${textClass}`}>
                  {card.title}
                </div>
                <div className={`text-xs ${mutedClass} mt-1`}>
                  {card.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "timeline": {
      const c = slide.content as TimelineContent;
      return (
        <div className="flex flex-col gap-4 p-8">
          <h2
            className={`text-2xl font-bold ${textClass}`}
            style={{ fontFamily: theme.fontDisplay }}
          >
            {c.heading}
          </h2>
          <div className="space-y-4">
            {c.items.map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className="w-3 h-3 rounded-full mt-1"
                    style={{ background: theme.accentColor }}
                  />
                  {i < c.items.length - 1 && (
                    <div
                      className="w-0.5 flex-1 mt-1"
                      style={{ background: `${theme.accentColor}40` }}
                    />
                  )}
                </div>
                <div className="pb-4">
                  <span
                    className="text-xs font-mono"
                    style={{ color: theme.accentColor }}
                  >
                    {item.date}
                  </span>
                  <div className={`font-semibold text-sm ${textClass}`}>
                    {item.title}
                  </div>
                  <div className={`text-xs ${mutedClass}`}>
                    {item.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
  }
}

export default function SlideCanvas({ project }: { project: Project }) {
  const { activeSlideId } = useEditorStore();
  const slide =
    project.slides.find((s) => s.id === activeSlideId) || project.slides[0];

  if (!slide)
    return (
      <main className="flex-1 flex items-center justify-center text-white/30">
        <p>اسلایدی انتخاب نشده</p>
      </main>
    );

  return (
    <main className="flex-1 flex items-center justify-center p-8 bg-[#0d1117]">
      <div
        className="w-full max-w-2xl aspect-video rounded-2xl overflow-hidden shadow-2xl relative"
        style={{ background: project.theme.bgColor }}
      >
        {renderSlidePreview(slide, project.theme)}
      </div>
    </main>
  );
}
