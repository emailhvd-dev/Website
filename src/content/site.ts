export type BrandColorKey =
  | "cream"
  | "orange"
  | "violet"
  | "teal"
  | "cobalt"
  | "charcoal";

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: [string, string, string]; // TODO: confirm deliverables with HVD
  image: string;
  imageAlt: string;
  artKey?: "social" | "branding" | "ads" | "ai";
}

export interface ProcessStage {
  id: string;
  number: string;
  title: string;
  line: string;
  color: Exclude<BrandColorKey, "cream">;
  image: string;
  imageAlt: string;
}

export interface ClientLogo {
  name: string;
  src: string;
  href?: string;
}

export interface FounderProfile {
  id: string;
  name: string;
  role: string;
  initial: string;
  accentClass: string;
  photo: string; // Empty until HVD supplies real founder cut-out photo (never AI-generated)
  photoAlt: string;
}

export interface FeedbackItem {
  id: string;
  quote: string;
  author: string;
  company: string;
  instagramUrl: string;
  initials: string;
  accentClass: string;
  avatar?: string; // Set to "/clients/<handle>.jpg" once real Instagram pfp files are placed in public/clients/
}

export const BRAND_COLORS: Record<
  BrandColorKey,
  { hex: string; textHex: string; largeTextHex?: string }
> = {
  cream: { hex: "#FFF3E2", textHex: "#1A1A1A" },
  orange: { hex: "#D85A24", textHex: "#000000", largeTextHex: "#FFF3E2" },
  violet: { hex: "#6844B8", textHex: "#FFF3E2" },
  teal: { hex: "#167D68", textHex: "#FFF3E2" },
  cobalt: { hex: "#2859B8", textHex: "#FFF3E2" },
  charcoal: { hex: "#1A1A1A", textHex: "#FFF3E2" },
};

export const SITE_COPY = {
  brandName: "HVD",
  hero: {
    // Confirm final approval from HVD before launch
    line1: "Boring is",
    line2: "cancelled.",
    subline: "Strategy. Content. Design. Digital chaos.",
    primaryCta: "Explore our work",
    secondaryCta: "Let’s talk",
  },
  about: {
    eyebrow: "About HVD",
    heading: "Why HVD exists.",
    subheading: "Not another boring agency.",
    body: "We connect strategy, storytelling, design and digital innovation to create brands people remember.",
    // Clean HD 4:3 studio scenes regenerated from HVD reference photos — confirm launch approval with HVD
    photos: [
      {
        id: "bts-1",
        src: "/hvd/about-hd-1.webp",
        alt: "Planning and storyboarding campaign direction at HVD",
      },
      {
        id: "bts-2",
        src: "/hvd/about-hd-2.webp",
        alt: "Camera operator setting up a product shoot under studio lighting",
      },
      {
        id: "bts-3",
        src: "/hvd/about-hd-3.webp",
        alt: "Editing video footage on a laptop timeline at HVD",
      },
    ],
  },
  work: {
    eyebrow: "Selected Work",
    heading: "Less talk. More work.",
    filters: ["All", "Video", "Social", "Digital"] as const,
  },
  process: {
    eyebrow: "Process",
    heading: "The edit timeline.",
    stages: [
      {
        id: "discover",
        number: "01",
        title: "Discover",
        line: "Audit the brand, audience and every frame worth keeping.",
        color: "orange",
        image: "/process/process-1.webp",
        imageAlt: "Magnifying glass on a warm cream surface representing discovery",
      },
      {
        id: "strategize",
        number: "02",
        title: "Strategize",
        line: "Map the story, channels and calendar before a camera rolls.",
        color: "cobalt",
        image: "/process/process-2.webp",
        imageAlt: "Folded map on a warm cream surface representing strategy",
      },
      {
        id: "create",
        number: "03",
        title: "Create",
        line: "Shoot, design and build assets engineered to hold attention.",
        color: "violet",
        image: "/process/process-3.webp",
        imageAlt: "Camera object on a warm cream surface representing creation",
      },
      {
        id: "refine",
        number: "04",
        title: "Refine",
        line: "Tighten the pacing, polish the details and cut the filler.",
        color: "teal",
        image: "/process/process-4.webp",
        imageAlt: "Scissors on a warm cream surface representing editing and refinement",
      },
      {
        id: "launch-grow",
        number: "05",
        title: "Launch & Grow",
        line: "Publish, test paid creative and double down on what performs.",
        color: "charcoal",
        image: "/process/process-5.webp",
        imageAlt: "Toy rocket on a warm cream surface representing launch and growth",
      },
    ] satisfies ProcessStage[],
  },
  services: {
    eyebrow: "Services",
    heading: "One studio. Endless possibilities.",
    // TODO: deliverables below require HVD approval before launch
    items: [
      {
        number: "01",
        title: "Videography",
        description: "Shoots and films made for your brand.",
        deliverables: [
          "Brand films & launch spots",
          "Event & wedding coverage",
          "On-location studio direction",
        ],
        image: "/process/process-3.webp",
        imageAlt: "Cinema camera prepared for a shoot",
      },
      {
        number: "02",
        title: "Video Editing",
        description: "Reels and edits that hold attention.",
        deliverables: [
          "Short-form reels & cutdowns",
          "Colour grading & sound design",
          "Multi-format social exports",
        ],
        image: "/work/work-03-hd.webp",
        imageAlt: "Laptop showing a multi-track video editing timeline",
      },
      {
        number: "03",
        title: "Social Media Management",
        description: "We run your channels day to day.",
        deliverables: [
          "Publishing & channel calendars",
          "Community replies & pacing",
          "Monthly performance reviews",
        ],
        image: "/work/work-02-coffee.webp",
        imageAlt: "Social media Reels feed and content calendar illustration",
        artKey: "social",
      },
      {
        number: "04",
        title: "Content Strategy",
        description: "Research and calendars with a purpose.",
        deliverables: [
          "Audience & category research",
          "Content pillars & formats",
          "Quarterly production roadmaps",
        ],
        image: "/process/process-2.webp",
        imageAlt: "Folded strategy map on cream surface",
      },
      {
        number: "05",
        title: "Graphic Design & Branding",
        description: "Identity and design you can recognise.",
        deliverables: [
          "Visual identity systems",
          "Campaign & social templates",
          "Packaging & print collateral",
        ],
        image: "/hero/hero-bg.webp",
        imageAlt: "Brand swatch fan, type specimen and vector curve illustration",
        artKey: "branding",
      },
      {
        number: "06",
        title: "Website Development",
        description: "Sites that show your work and bring enquiries.",
        deliverables: [
          "Responsive Next.js builds",
          "Interactive case-study pages",
          "Enquiry & lead capture flows",
        ],
        image: "/work/work-04-hd.webp",
        imageAlt: "Laptop and tablet displaying a responsive HVD-palette website layout",
      },
      {
        number: "07",
        title: "Meta Ads",
        description: "Paid campaigns on Instagram and Facebook.",
        deliverables: [
          "Ad creative scripting & edits",
          "Audience testing & retargeting",
          "Reporting & spend tuning",
        ],
        image: "/process/process-5.webp",
        imageAlt: "Paid campaign dashboard with A/B creative cards illustration",
        artKey: "ads",
      },
      {
        number: "08",
        title: "AI Content Production",
        description: "AI-assisted creative, directed by people.",
        deliverables: [
          "Visual concepting & moodboards",
          "Rapid asset variations",
          "Human art direction & polish",
        ],
        image: "/process/process-1.webp",
        imageAlt: "Human-directed AI creative frames and prompt bar illustration",
        artKey: "ai",
      },
    ] satisfies ServiceItem[],
  },
  // Hidden until HVD approves real client logos
  clients: {
    showClients: false,
    row1: [] as ClientLogo[],
    row2: [] as ClientLogo[],
  },
  // Real founder photos (background removed, faces untouched) replace initials when supplied.
  // Never generate founder faces.
  founders: {
    eyebrow: "Founders",
    heading: "Meet the creative chaos.",
    profiles: [
      {
        id: "harshvardhan-dubey",
        name: "Harshvardhan Dubey",
        role: "Founder",
        initial: "H",
        accentClass: "bg-teal",
        photo: "",
        photoAlt: "Portrait of Harshvardhan Dubey, Founder",
      },
      {
        id: "pooja-prajapati",
        name: "Pooja Prajapati",
        role: "Co-Founder",
        initial: "P",
        accentClass: "bg-cobalt",
        photo: "",
        photoAlt: "Portrait of Pooja Prajapati, Co-Founder",
      },
    ] satisfies FounderProfile[],
  },
  // Real approved client quotes with verified Instagram handles.
  // Drop real Instagram profile photos into public/clients/<id>.jpg and set `avatar` to display them.
  feedback: {
    eyebrow: "Our Clients & Feedback",
    heading: "Don’t just take our word for it.",
    items: [
      {
        id: "powerduo_20s",
        quote:
          "We often have last-minute video requirements because of our busy schedules. Even when I send him the footage just five hours before the deadline, he delivers on time without compromising the quality. His edits rarely need any changes, and that's what I really appreciate about working with him.",
        author: "@powerduo_20s",
        company: "",
        instagramUrl: "https://www.instagram.com/powerduo_20s/",
        initials: "PD",
        accentClass: "bg-orange text-black",
        avatar: "/clients/powerduo_20s.jpg",
      },
      {
        id: "keerti.purswani",
        quote:
          "Harsh did a great job editing podcast videos for my YouTube channel. He also edited reels for my vlogs, and I’m really happy with his work.",
        author: "@keerti.purswani",
        company: "",
        instagramUrl: "https://www.instagram.com/keerti.purswani/?hl=en",
        initials: "KP",
        accentClass: "bg-violet text-cream",
        avatar: "/clients/keerti.purswani.jpg",
      },
      {
        id: "sejcurates",
        quote:
          "Really happy with the way my reels turned out. Communication was smooth, and he was always open to feedback and making changes without any hesitation. Had a great experience working with him!",
        author: "@sejcurates",
        company: "",
        instagramUrl: "https://www.instagram.com/sejcurates",
        initials: "SC",
        accentClass: "bg-cobalt text-cream",
        avatar: "/clients/sejcurates.jpg",
      },
      {
        id: "happilyeverafter.reels",
        quote:
          "We've worked together on four wedding events, and every client had the same feedback – Harsh was amazing at his work. He puts his heart into every project, brings great energy and creative ideas, and gives his best in both video shooting and editing. It's always a pleasure working with him.",
        author: "@happilyeverafter.reels",
        company: "",
        instagramUrl: "https://www.instagram.com/happilyeverafter.reels/",
        initials: "HE",
        accentClass: "bg-charcoal text-cream",
        avatar: "/clients/happilyeverafter.reels.jpg",
      },
      {
        id: "pawanraikwar",
        quote:
          "Worked with Harsh on one event, and what I loved most was his friendly nature. It honestly felt like we had known each other for years. Even though he was shooting on an iPhone, his skills were impressive. He captured every moment from different angles, just like a professional cameraman. Really enjoyed working with him!",
        author: "@pawanraikwar",
        company: "",
        instagramUrl: "https://www.instagram.com/pawanraikwar/",
        initials: "PR",
        accentClass: "bg-teal text-cream",
        avatar: "/clients/pawanraikwar.jpg",
      },
      {
        id: "kopaldhariwal",
        quote:
          "During his eight months at The Wild Sheep, Harsh handled video editing, graphic designing, content planning and video shoots. Not once did he disappoint me throughout this journey. He consistently gave his best, and I was always happy with his work, dedication and creativity.",
        author: "@kopaldhariwal",
        company: "The Wild Sheep",
        instagramUrl: "https://www.instagram.com/kopaldhariwal/",
        initials: "KD",
        accentClass: "bg-orange text-black",
        avatar: "/clients/kopaldhariwal.jpg",
      },
      {
        id: "physionation_drdimpy",
        quote:
          "When I first spoke to him, I wasn't sure if he had experience creating content for the healthcare field. But what impressed me was how quickly he understood my requirements and came up with relevant ideas. He did a great job shooting and editing my physiotherapy videos, and I was really happy with the results.",
        author: "@physionation_drdimpy",
        company: "",
        instagramUrl: "https://www.instagram.com/physionation_drdimpy/",
        initials: "DD",
        accentClass: "bg-violet text-cream",
        avatar: "/clients/physionation_drdimpy.jpg",
      },
      {
        id: "riyaelity",
        quote:
          "He worked with us as a freelancer and edited one of my podcast videos, which reached 1 million views. I'm really happy with his work and have already recommended him to my connections. If you're reading this and looking for a video editor, I'd definitely recommend him!",
        author: "@riyaelity",
        company: "",
        instagramUrl: "https://www.instagram.com/riyaelity/",
        initials: "RE",
        accentClass: "bg-cobalt text-cream",
        avatar: "/clients/riyaelity.jpg",
      },
    ] satisfies FeedbackItem[],
  },
  contact: {
    eyebrow: "Contact",
    heading: "Let’s make some noise.",
    subline:
      "Tell us what you are building. Pick the services you need and we will reply with next steps.",
    budgets: [
      "Under ₹50k",
      "₹50k – ₹1.5L",
      "₹1.5L – ₹5L",
      "₹5L+",
      "Not sure yet",
    ],
    location: "Jaipur, India / available pan-India",
    instagramHandle: "@user.hvd",
    instagramUrl: "https://www.instagram.com/user.hvd/",
  },
  navLinks: [
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
};
