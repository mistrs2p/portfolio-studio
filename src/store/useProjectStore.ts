/**
 * ZUSTAND 101:
 * - create() → یه store می‌سازه
 * - persist() → داده‌ها رو localStorage ذخیره می‌کنه
 * - هر کامپوننت فقط با useProjectStore() بهش وصل میشه، بدون Provider
 */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import type { Project, Slide, SlideType, Theme } from "@/types";

export const THEMES: Record<string, Theme> = {
  aurora: {
    preset: "aurora",
    accentColor: "#7C3AED",
    accentColor2: "#06B6D4",
    bgColor: "#0f0a2a",
    textColor: "#f1f5f9",
    fontDisplay: "Instrument Serif",
    fontBody: "Inter",
  },
  neon: {
    preset: "neon",
    accentColor: "#FF006E",
    accentColor2: "#3A86FF",
    bgColor: "#0a0a0f",
    textColor: "#f1f5f9",
    fontDisplay: "Bebas Neue",
    fontBody: "Inter",
  },
  minimal: {
    preset: "minimal",
    accentColor: "#2563EB",
    accentColor2: "#F97066",
    bgColor: "#F0F7FF",
    textColor: "#0f172a",
    fontDisplay: "Plus Jakarta Sans",
    fontBody: "Inter",
  },
  editorial: {
    preset: "editorial",
    accentColor: "#800020",
    accentColor2: "#B8860B",
    bgColor: "#FFFCF5",
    textColor: "#1a1a2e",
    fontDisplay: "DM Serif Display",
    fontBody: "DM Sans",
  },
  venture: {
    preset: "venture",
    accentColor: "#F97316",
    accentColor2: "#14B8A6",
    bgColor: "#18181B",
    textColor: "#fafafa",
    fontDisplay: "Archivo Black",
    fontBody: "DM Sans",
  },
};

const defaultContent = (type: SlideType) => {
  switch (type) {
    case "title":
      return { title: "عنوان اصلی", subtitle: "توضیح کوتاه", emoji: "🚀" };
    case "bullets":
      return {
        heading: "نکات کلیدی",
        bullets: ["نکته اول", "نکته دوم", "نکته سوم"],
      };
    case "stats":
      return {
        heading: "آمار",
        stats: [
          { value: "120", label: "پروژه", suffix: "+" },
          { value: "5", label: "سال", suffix: "yr" },
          { value: "98", label: "رضایت", suffix: "%" },
        ],
      };
    case "cards":
      return {
        heading: "مهارت‌ها",
        cards: [
          { emoji: "⚛️", title: "React", description: "فرانت‌اند" },
          { emoji: "🟢", title: "Node.js", description: "بک‌اند" },
          { emoji: "🗄️", title: "MongoDB", description: "دیتابیس" },
        ],
      };
    case "timeline":
      return {
        heading: "مسیر شغلی",
        items: [
          { date: "۱۴۰۱", title: "شروع", description: "اولین پروژه" },
          { date: "۱۴۰۳", title: "ارشد", description: "تیم لید" },
        ],
      };
  }
};

interface ProjectStore {
  projects: Project[];
  addProject: (
    data: Omit<Project, "id" | "createdAt" | "updatedAt" | "slides">,
  ) => string;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  getProject: (id: string) => Project | undefined;
  addSlide: (projectId: string, type: SlideType) => void;
  updateSlide: (projectId: string, slideId: string, content: object) => void;
  deleteSlide: (projectId: string, slideId: string) => void;
  reorderSlides: (projectId: string, slides: Slide[]) => void;
}

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set, get) => ({
      projects: [
        {
          id: "demo-1",
          title: "پورتفولیو نمونه",
          description: "معرفی مهارت‌ها",
          theme: THEMES.aurora,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          slides: [
            {
              id: "s1",
              type: "title",
              order: 0,
              content: {
                title: "سلام، من Ryan هستم",
                subtitle: "Full-Stack Developer",
                emoji: "👨‍💻",
              },
            },
            {
              id: "s2",
              type: "stats",
              order: 1,
              content: {
                heading: "در یک نگاه",
                stats: [
                  { value: "4", label: "سال تجربه", suffix: "+" },
                  { value: "30", label: "پروژه", suffix: "+" },
                  { value: "100", label: "رضایت", suffix: "%" },
                ],
              },
            },
            {
              id: "s3",
              type: "cards",
              order: 2,
              content: {
                heading: "تکنولوژی‌ها",
                cards: [
                  {
                    emoji: "⚛️",
                    title: "React/Next",
                    description: "فرانت‌اند",
                  },
                  { emoji: "🟢", title: "Node.js", description: "بک‌اند" },
                  { emoji: "🗄️", title: "MongoDB", description: "دیتابیس" },
                ],
              },
            },
            {
              id: "s4",
              type: "timeline",
              order: 3,
              content: {
                heading: "تجربه",
                items: [
                  { date: "۱۴۰۱", title: "فریلنسر", description: "شروع مستقل" },
                  { date: "۱۴۰۳", title: "تیم لید", description: "مدیریت تیم" },
                ],
              },
            },
          ],
        },
      ],

      addProject: (data) => {
        const id = uuidv4();
        set((s) => ({
          projects: [
            ...s.projects,
            {
              ...data,
              id,
              slides: [],
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
        }));
        return id;
      },
      updateProject: (id, updates) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id
              ? { ...p, ...updates, updatedAt: new Date().toISOString() }
              : p,
          ),
        })),
      deleteProject: (id) =>
        set((s) => ({ projects: s.projects.filter((p) => p.id !== id) })),
      getProject: (id) => get().projects.find((p) => p.id === id),

      addSlide: (projectId, type) => {
        const project = get().getProject(projectId);
        if (!project) return;
        const newSlide: Slide = {
          id: uuidv4(),
          type,
          order: project.slides.length,
          content: defaultContent(type),
        };
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  slides: [...p.slides, newSlide],
                  updatedAt: new Date().toISOString(),
                }
              : p,
          ),
        }));
      },
      updateSlide: (projectId, slideId, content) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  updatedAt: new Date().toISOString(),
                  slides: p.slides.map((sl) =>
                    sl.id === slideId
                      ? { ...sl, content: { ...sl.content, ...content } }
                      : sl,
                  ),
                }
              : p,
          ),
        })),
      deleteSlide: (projectId, slideId) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  updatedAt: new Date().toISOString(),
                  slides: p.slides
                    .filter((sl) => sl.id !== slideId)
                    .map((sl, i) => ({ ...sl, order: i })),
                }
              : p,
          ),
        })),
      reorderSlides: (projectId, slides) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId
              ? { ...p, slides, updatedAt: new Date().toISOString() }
              : p,
          ),
        })),
    }),
    { name: "portfolio-studio-data" },
  ),
);
