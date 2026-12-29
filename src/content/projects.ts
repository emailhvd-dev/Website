export type ProjectCategory = "Video" | "Social" | "Digital";

export interface ProjectSample {
  id: string;
  title: string;
  tag: string;
  thumb: string;
  driveId: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  tag?: string;
  description: string;
  thumbnail: string;
  video: string;
  driveId?: string;
  objective: string;
  approach: string;
  deliverables: string[];
  results: string;
  samples?: ProjectSample[];
}

// Each card in Selected Work (#work) is a real HVD project/reel straight from Drive.
// More Wedding, UGC, and BTS projects can be added directly to this list as they upload.
export const PROJECTS: Project[] = [
  {
    slug: "event-highlight-reel",
    title: "Event Highlight Reel",
    category: "Video",
    tag: "Event",
    description:
      "High-energy evening event & dance-floor edit capturing crowd momentum and live lights.",
    thumbnail: "/work/samples/event-party.webp",
    video: "",
    driveId: "1TY0UxNtl0tAXMbs-onuR7rn5eB3YeOP-",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "creator-ugc-reel",
    title: "Creator / UGC Reel",
    category: "Social",
    tag: "UGC",
    description:
      "Fast-paced creator reel built for retention, crisp hooks and effortless brand integration.",
    thumbnail: "/work/samples/ugc-01.webp",
    video: "",
    driveId: "1bMNN54h4Vk13W4iKh_sdpHOJfZIHwLrc",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "on-site-brand-reel",
    title: "On-Site Brand Reel",
    category: "Video",
    tag: "Brand",
    description:
      "Presenter-led industrial facility walkthrough with kinetic captions and punchy pacing.",
    thumbnail: "/work/samples/brand-presenter.webp",
    video: "",
    driveId: "1JQgFNHjcfRebtgFPyBLPZgSL67b8tFA0",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "location-road-promo",
    title: "Location & Road Promo",
    category: "Video",
    tag: "Promo",
    description:
      "Dynamic outdoor campaign cut spotlighting real estate and automotive visuals on location.",
    thumbnail: "/work/samples/brand-road.webp",
    video: "",
    driveId: "1rmpjgZvWcmTPUYbnpoUk7EdVGmB466_F",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "aerial-establishing-cut",
    title: "Aerial Establishing Cut",
    category: "Video",
    tag: "Drone",
    description:
      "Moody top-down drone sequence framing a red boat and circling birds for cinematic storytelling.",
    thumbnail: "/work/samples/cinematic-drone.webp",
    video: "",
    driveId: "1HCd51qia_7qFOpd-Z33BwFddrXAt3ECL",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "storefront-showcase",
    title: "Storefront Showcase",
    category: "Social",
    tag: "Retail",
    description:
      "Punchy vertical exterior promo crafted for local footfall and Instagram Reels discovery.",
    thumbnail: "/work/samples/brand-storefront.webp",
    video: "",
    driveId: "1F4FWZLDRnp8jgYNvJB_xzGU1V84Ybwxq",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "digital-experiences",
    title: "Digital Experiences",
    category: "Digital",
    tag: "Web",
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
