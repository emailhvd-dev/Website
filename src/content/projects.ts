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
  aspect?: "portrait" | "landscape";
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
    slug: "airbnb-shoot",
    title: "AIRBNB Shoot",
    category: "Social",
    tag: "Airbnb",
    description:
      "Showcasing beautiful stays through influencer-led content. Creating cinematic property tours that inspire more bookings.",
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
    slug: "vehicle-delivery-shoot",
    title: "Vehicle Delivery Shoot",
    category: "Video",
    tag: "Promo",
    description:
      "Capturing the excitement of a new beginning through cinematic storytelling. Turning a special milestone into a memorable visual experience.",
    thumbnail: "/work/samples/brand-road.webp",
    video: "",
    driveId: "1rmpjgZvWcmTPUYbnpoUk7EdVGmB466_F",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "cinematic-drone-shoot",
    title: "Cinematic Drone Shoot",
    category: "Video",
    tag: "Drone",
    description:
      "Capturing breathtaking aerial perspectives and transforming ordinary landscapes into extraordinary cinematic experiences.",
    thumbnail: "/work/samples/cinematic-drone.webp",
    video: "",
    driveId: "1HCd51qia_7qFOpd-Z33BwFddrXAt3ECL",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "food-restaurant-shoots",
    title: "Food & Restaurant Shoots",
    category: "Social",
    tag: "Food",
    description:
      "Bringing flavours, ambience and dining experiences to life. Creating mouth-watering visuals that turn viewers into customers.",
    thumbnail: "/work/reels/food-restaurant.webp",
    video: "/work/reels/food-restaurant.mp4",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "healthcare-videos",
    title: "Healthcare Videos",
    category: "Social",
    tag: "Health",
    description:
      "Making medical information easy to understand through engaging videos. Helping doctors connect with patients and build trust.",
    thumbnail: "/work/reels/healthcare-videos.webp",
    video: "/work/reels/healthcare-videos.mp4",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "casual-vlogs",
    title: "Casual Vlogs",
    category: "Social",
    tag: "Vlog",
    description:
      "Capturing real moments with a creative touch. Turning everyday experiences into engaging stories.",
    thumbnail: "/work/reels/casual-vlogs.webp",
    video: "/work/reels/casual-vlogs.mp4",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "wedding-reels",
    title: "Wedding Reels",
    category: "Video",
    tag: "Wedding",
    description:
      "Capturing love, laughter and unforgettable moments. Turning your special day into timeless cinematic memories.",
    thumbnail: "/work/reels/wedding-reels.webp",
    video: "/work/reels/wedding-reels.mp4",
    aspect: "landscape",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "shop-promotions",
    title: "Shop Promotions",
    category: "Social",
    tag: "Retail",
    description:
      "Showcasing your products, store and shopping experience through creative videos. Helping your business attract attention and reach more customers.",
    thumbnail: "/work/reels/shop-promotions.webp",
    video: "/work/reels/shop-promotions.mp4",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "conceptual-storytelling",
    title: "Conceptual Storytelling",
    category: "Video",
    tag: "Story",
    description:
      "Turning creative ideas into meaningful visual stories. Creating unique content that connects with people and leaves a lasting impression.",
    thumbnail: "/work/reels/conceptual-storytelling.webp",
    video: "/work/reels/conceptual-storytelling.mp4",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
  {
    slug: "ai-videos",
    title: "AI Videos",
    category: "Video",
    tag: "AI",
    description:
      "Bringing imagination to life with AI-powered visuals. Creating extraordinary content beyond the limits of traditional production.",
    thumbnail: "/work/reels/ai-videos.webp",
    video: "/work/reels/ai-videos.mp4",
    objective: "",
    approach: "",
    deliverables: [],
    results: "",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
