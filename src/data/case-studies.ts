export type FeaturedProject = {
  slug: string;
  hoverLabel?: string;
  hideHoverArrow?: boolean;
  comingSoon?: boolean;
  title: string;
  summary: string;
  image: { src: string; alt: string; width: number; height: number; unoptimized?: boolean; cropScale?: number };
};

export const agenticProject = {
  slug: "agentic-workflows",
  title: "Agentic Workflows",
  summary: "Designed AI-assisted workflows at WSIB that let people review, correct, and undo automated decisions.",
  image: {
    src: "/images/ThumbnailAgentic.png",
    alt: "Inventory management queue showing review status, filters, and actions for individual products.",
    width: 4326,
    height: 3169,
    unoptimized: true,
  },
} satisfies FeaturedProject;

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "personalized-dashboards",
    title: "Personalized Dashboards",
    summary: "Designed an AI-powered analytics experience for WSIB that turns natural-language questions into transparent data insights and customizable dashboards.",
    image: {
      src: "/images/ThumbnailDashboards.png",
      alt: "WSIB analytics dashboard showing claims, account registration data, and a trend chart.",
      width: 4326,
      height: 3169,
      unoptimized: true,
      cropScale: 1.05,
    },
  },
  { ...agenticProject, image: { ...agenticProject.image, cropScale: 1.05 } },
  {
    slug: "ai-hub",
    comingSoon: true,
    hoverLabel: "Coming soon!",
    hideHoverArrow: true,
    title: "AI Hub",
    summary: "Designed a central hub where WSIB employees can discover AI tools, save their favorites, and learn how to use them.",
    image: {
      src: "/images/ThumbnailAIHub.png",
      alt: "WSIB AI portal showing a chat prompt, suggested tasks, and a guide to using the assistant.",
      width: 4130,
      height: 3026,
      unoptimized: true,
      cropScale: 1.05,
    },
  },
  {
    slug: "quest-reimagined",
    comingSoon: true,
    hoverLabel: "Coming soon!",
    hideHoverArrow: true,
    title: "Quest Reimagined",
    summary: "Redesigned Quest, the University of Waterloo student portal experience to be more intuitive and less overwhelming.",
    image: {
      src: "/images/quest-reimagined-card.png",
      alt: "Quest student portal redesign showing a home dashboard and personal documents on two laptops.",
      width: 2019,
      height: 1458,
    },
  },
];

export const caseStudies = [
  ...featuredProjects,
  // Keep the original setup route available until the real case studies are ready.
  { slug: "sample-project", title: "Sample project", summary: "A starting point for a future UX case study." },
];
