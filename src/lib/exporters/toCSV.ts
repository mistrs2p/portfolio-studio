import type {
  Project,
  TitleContent,
  BulletsContent,
  StatsContent,
  CardsContent,
  TimelineContent,
} from "@/types";

export function exportToCSV(project: Project): string {
  const rows = [["slide_number", "type", "field", "value"]];
  const sorted = [...project.slides].sort((a, b) => a.order - b.order);

  sorted.forEach((slide, i) => {
    const n = String(i + 1);
    switch (slide.type) {
      case "title": {
        const c = slide.content as TitleContent;
        rows.push(
          [n, "title", "title", c.title],
          [n, "title", "subtitle", c.subtitle],
          [n, "title", "emoji", c.emoji],
        );
        break;
      }
      case "bullets": {
        const c = slide.content as BulletsContent;
        rows.push([n, "bullets", "heading", c.heading]);
        c.bullets.forEach((b, j) =>
          rows.push([n, "bullets", `bullet_${j + 1}`, b]),
        );
        break;
      }
      case "stats": {
        const c = slide.content as StatsContent;
        rows.push([n, "stats", "heading", c.heading]);
        c.stats.forEach((s, j) =>
          rows.push(
            [n, "stats", `stat_${j + 1}_value`, s.value],
            [n, "stats", `stat_${j + 1}_label`, s.label],
          ),
        );
        break;
      }
      case "cards": {
        const c = slide.content as CardsContent;
        rows.push([n, "cards", "heading", c.heading]);
        c.cards.forEach((card, j) =>
          rows.push(
            [n, "cards", `card_${j + 1}_title`, card.title],
            [n, "cards", `card_${j + 1}_desc`, card.description],
          ),
        );
        break;
      }
      case "timeline": {
        const c = slide.content as TimelineContent;
        rows.push([n, "timeline", "heading", c.heading]);
        c.items.forEach((item, j) =>
          rows.push(
            [n, "timeline", `item_${j + 1}_date`, item.date],
            [n, "timeline", `item_${j + 1}_title`, item.title],
          ),
        );
        break;
      }
    }
  });

  return rows
    .map((r) =>
      r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","),
    )
    .join("\n");
}
