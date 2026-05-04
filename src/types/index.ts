export type SlideType = "title" | "bullets" | "stats" | "cards" | "timeline";

export interface TitleContent {
  title: string;
  subtitle: string;
  emoji: string;
}
export interface BulletsContent {
  heading: string;
  bullets: string[];
}
export interface Stat {
  value: string;
  label: string;
  suffix?: string;
}
export interface StatsContent {
  heading: string;
  stats: Stat[];
}
export interface Card {
  emoji: string;
  title: string;
  description: string;
}
export interface CardsContent {
  heading: string;
  cards: Card[];
}
export interface TimelineItem {
  date: string;
  title: string;
  description: string;
}
export interface TimelineContent {
  heading: string;
  items: TimelineItem[];
}

export type SlideContent =
  | TitleContent
  | BulletsContent
  | StatsContent
  | CardsContent
  | TimelineContent;

export interface Slide {
  id: string;
  type: SlideType;
  content: SlideContent;
  order: number;
}

export type ThemePreset =
  | "aurora"
  | "neon"
  | "minimal"
  | "editorial"
  | "venture";
export interface Theme {
  preset: ThemePreset;
  accentColor: string;
  accentColor2: string;
  bgColor: string;
  textColor: string;
  fontDisplay: string;
  fontBody: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  theme: Theme;
  slides: Slide[];
  createdAt: string;
  updatedAt: string;
}
