// Dev-only: copy variants for case studies, switchable on the page in `astro dev`
// (CopySwitcher.astro). Never shipped: the switcher renders only when import.meta.env.DEV.
// After the author picks, the winner goes into src/content/projects/<slug>.md and the
// slug's entry here is deleted.
//
// Rules for every variant (docs/DECISIONS.md, "Copy — 2026-11-28"): no invented facts;
// copy describes the body of work and never points at the visuals ("like this", "this
// brochure"); no AI-slop vocabulary; chapters follow the visuals' strands in order.

export type CopyVariant = {
  id: string;
  name: string;
  summary: string; // meta description
  intro: string[];
  role?: string;
  team?: string;
  teamSize?: string;
  scope?: string[];
  chapters: [string, string, string]; // blank line = new paragraph
};

export const copyVariants: Record<string, CopyVariant[]> = {
  // Schneider Electric: B+ picked 2026-11-28 and moved into the .md; variants deleted.
  // Twisto: C+ picked 2026-11-28 and moved into the .md; variants deleted.
  // Docplanner Websites: C+ intro B picked 2026-11-28 and moved into the .md; variants deleted.
  // Docplanner Payments: C+ picked 2026-11-28 and moved into the .md; variants deleted.
  // ZENimator: C picked 2026-12-03, revised to C+ and moved into the .md; variants deleted.
  // ZEN.COM Cash: C reordered to the visuals picked 2026-12-03 and moved into the .md; variants deleted.
};
