import type {
  Project,
  TitleContent,
  BulletsContent,
  StatsContent,
  CardsContent,
  TimelineContent,
} from "@/types";

export function exportToMarkdown(project: Project): string {
  const sorted = [...project.slides].sort((a, b) => a.order - b.order);
  let md = `# ${project.title}\n\n> ${project.description}\n\n---\n\n`;

  sorted.forEach((slide, i) => {
    md += `## اسلاید ${i + 1}\n\n`;
    switch (slide.type) {
      case "title": {
        const c = slide.content as TitleContent;
        md += `${c.emoji} **${c.title}**\n\n_${c.subtitle}_\n\n`;
        break;
      }
      case "bullets": {
        const c = slide.content as BulletsContent;
        md += `### ${c.heading}\n\n`;
        c.bullets.forEach((b) => {
          md += `- ${b}\n`;
        });
        md += "\n";
        break;
      }
      case "stats": {
        const c = slide.content as StatsContent;
        md += `### ${c.heading}\n\n| عدد | برچسب |\n|---|---|\n`;
        c.stats.forEach((s) => {
          md += `| **${s.value}${s.suffix || ""}** | ${s.label} |\n`;
        });
        md += "\n";
        break;
      }
      case "cards": {
        const c = slide.content as CardsContent;
        md += `### ${c.heading}\n\n`;
        c.cards.forEach((card) => {
          md += `#### ${card.emoji} ${card.title}\n${card.description}\n\n`;
        });
        break;
      }
      case "timeline": {
        const c = slide.content as TimelineContent;
        md += `### ${c.heading}\n\n`;
        c.items.forEach((item) => {
          md += `- **${item.date}** — ${item.title}: ${item.description}\n`;
        });
        md += "\n";
        break;
      }
    }
    md += "---\n\n";
  });
  return md;
}
