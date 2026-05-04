"use client";
import { useEditorStore } from "@/store/useEditorStore";
import { useProjectStore } from "@/store/useProjectStore";
import { THEMES } from "@/store/useProjectStore";
import type {
  Project,
  TitleContent,
  BulletsContent,
  StatsContent,
  CardsContent,
  TimelineContent,
} from "@/types";

export default function PropertiesPanel({ project }: { project: Project }) {
  const { activeSlideId } = useEditorStore();
  const { updateSlide, updateProject } = useProjectStore();
  const slide = project.slides.find((s) => s.id === activeSlideId);

  const update = (content: object) => {
    if (!slide) return;
    updateSlide(project.id, slide.id, content);
  };

  return (
    <aside className="w-64 bg-[#161b22] border-l border-white/10 overflow-y-auto p-4 space-y-6">
      {/* Theme selector */}
      <div>
        <p className="text-xs text-white/40 mb-2 uppercase tracking-wider">
          تم پروژه
        </p>
        <div className="grid grid-cols-5 gap-1.5">
          {Object.entries(THEMES).map(([key, theme]) => (
            <button
              key={key}
              title={key}
              onClick={() => updateProject(project.id, { theme: THEMES[key] })}
              className={`h-8 rounded-lg transition ring-2 ${project.theme.preset === key ? "ring-white scale-110" : "ring-transparent"}`}
              style={{
                background: `linear-gradient(135deg, ${theme.accentColor}, ${theme.accentColor2})`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Slide properties */}
      {slide && (
        <div>
          <p className="text-xs text-white/40 mb-3 uppercase tracking-wider">
            ویرایش اسلاید
          </p>

          {slide.type === "title" &&
            (() => {
              const c = slide.content as TitleContent;
              return (
                <div className="space-y-3">
                  <Field
                    label="ایموجی"
                    value={c.emoji}
                    onChange={(v) => update({ emoji: v })}
                  />
                  <Field
                    label="عنوان"
                    value={c.title}
                    onChange={(v) => update({ title: v })}
                  />
                  <Field
                    label="زیرعنوان"
                    value={c.subtitle}
                    onChange={(v) => update({ subtitle: v })}
                  />
                </div>
              );
            })()}

          {slide.type === "bullets" &&
            (() => {
              const c = slide.content as BulletsContent;
              return (
                <div className="space-y-3">
                  <Field
                    label="عنوان"
                    value={c.heading}
                    onChange={(v) => update({ heading: v })}
                  />
                  {c.bullets.map((b, i) => (
                    <Field
                      key={i}
                      label={`نکته ${i + 1}`}
                      value={b}
                      onChange={(v) =>
                        update({
                          bullets: c.bullets.map((x, j) => (j === i ? v : x)),
                        })
                      }
                    />
                  ))}
                </div>
              );
            })()}

          {slide.type === "stats" &&
            (() => {
              const c = slide.content as StatsContent;
              return (
                <div className="space-y-3">
                  <Field
                    label="عنوان"
                    value={c.heading}
                    onChange={(v) => update({ heading: v })}
                  />
                  {c.stats.map((s, i) => (
                    <div
                      key={i}
                      className="bg-white/5 rounded-lg p-2 space-y-1.5"
                    >
                      <Field
                        label="عدد"
                        value={s.value}
                        onChange={(v) =>
                          update({
                            stats: c.stats.map((x, j) =>
                              j === i ? { ...x, value: v } : x,
                            ),
                          })
                        }
                      />
                      <Field
                        label="برچسب"
                        value={s.label}
                        onChange={(v) =>
                          update({
                            stats: c.stats.map((x, j) =>
                              j === i ? { ...x, label: v } : x,
                            ),
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              );
            })()}

          {slide.type === "cards" &&
            (() => {
              const c = slide.content as CardsContent;
              return (
                <div className="space-y-3">
                  <Field
                    label="عنوان"
                    value={c.heading}
                    onChange={(v) => update({ heading: v })}
                  />
                  {c.cards.map((card, i) => (
                    <div
                      key={i}
                      className="bg-white/5 rounded-lg p-2 space-y-1.5"
                    >
                      <Field
                        label="ایموجی"
                        value={card.emoji}
                        onChange={(v) =>
                          update({
                            cards: c.cards.map((x, j) =>
                              j === i ? { ...x, emoji: v } : x,
                            ),
                          })
                        }
                      />
                      <Field
                        label="عنوان"
                        value={card.title}
                        onChange={(v) =>
                          update({
                            cards: c.cards.map((x, j) =>
                              j === i ? { ...x, title: v } : x,
                            ),
                          })
                        }
                      />
                      <Field
                        label="توضیح"
                        value={card.description}
                        onChange={(v) =>
                          update({
                            cards: c.cards.map((x, j) =>
                              j === i ? { ...x, description: v } : x,
                            ),
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              );
            })()}

          {slide.type === "timeline" &&
            (() => {
              const c = slide.content as TimelineContent;
              return (
                <div className="space-y-3">
                  <Field
                    label="عنوان"
                    value={c.heading}
                    onChange={(v) => update({ heading: v })}
                  />
                  {c.items.map((item, i) => (
                    <div
                      key={i}
                      className="bg-white/5 rounded-lg p-2 space-y-1.5"
                    >
                      <Field
                        label="تاریخ"
                        value={item.date}
                        onChange={(v) =>
                          update({
                            items: c.items.map((x, j) =>
                              j === i ? { ...x, date: v } : x,
                            ),
                          })
                        }
                      />
                      <Field
                        label="عنوان"
                        value={item.title}
                        onChange={(v) =>
                          update({
                            items: c.items.map((x, j) =>
                              j === i ? { ...x, title: v } : x,
                            ),
                          })
                        }
                      />
                      <Field
                        label="توضیح"
                        value={item.description}
                        onChange={(v) =>
                          update({
                            items: c.items.map((x, j) =>
                              j === i ? { ...x, description: v } : x,
                            ),
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              );
            })()}
        </div>
      )}
    </aside>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-xs text-white/40 block mb-1">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-sm outline-none focus:border-violet-500 transition"
      />
    </div>
  );
}
