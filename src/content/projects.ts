export type ProjectCategory = "Video" | "Social" | "Digital";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  thumbnail: string;
  video: string;
  objective: string;
  approach: string;
  deliverables: string[];
  results: string;
}

// TODO: Before launch, replace all sample images and titles below with 4–8
// approved real HVD projects, thumbnails, optional 4–6 s muted loop videos,
// and verified case-study copy. Unknown fields stay empty and hidden.
export const PROJECTS: Project[] = [
  {
    slug: "wedding-and-events",
    title: "Wedding & Events",
    category: "Video",
    description:
      "Cinematic event coverage, highlight reels and same-day edits built to be replayed.",
    thumbnail: "/work/work-01.webp",
    video: "",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "brand-campaigns",
    title: "Brand Campaigns",
    category: "Video",
    description:
      "Product storytelling, launch films and visual assets tailored for standout brands.",
    thumbnail: "/work/work-02-coffee.webp",
    video: "",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "social-media",
    title: "Social Media",
    category: "Social",
    description:
      "High-retention edits, calendars and creative systems made for daily channel growth.",
    thumbnail: "/work/work-03-hd.webp",
    video: "",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "digital-experiences",
    title: "Digital Experiences",
    category: "Digital",
    description:
      "Fast, art-directed websites designed to showcase craft and bring qualified enquiries.",
    thumbnail: "/work/work-04-hd.webp",
    video: "",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
