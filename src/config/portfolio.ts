export type PortfolioItem = {
  id: string;
  url?: string;
  stack: string[];
};

/** Proof of end-to-end delivery — copy lives in dictionaries. */
export const portfolio: PortfolioItem[] = [
  {
    id: "veno",
    url: "https://veno.slyk.pl",
    stack: ["Go", "HTMX", "SQLite", "PWA"],
  },
  {
    id: "thebill",
    url: "https://thebill.slyk.pl",
    stack: ["Go", "SQLite", "HTMX"],
  },
  {
    id: "vixa",
    url: "https://oskarro.com",
    stack: ["Java", "Spring", "Angular", "PostgreSQL"],
  },
  {
    id: "pingair",
    stack: ["Go", "Automation"],
  },
];
