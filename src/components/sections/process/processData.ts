export interface ProcessConsoleStage {
  id: string;
  num: string;
  title: string;
  line: string;
  image: string;
  imageAlt: string;
  timecode: string;
  // Color tokens for active timeline clip & panel badge (strict contrast verified)
  chipClass: string;
  badgeClass: string;
  titleColorClass: string;
  underlineHex: string;
}

export const PROCESS_STAGES: ProcessConsoleStage[] = [
  {
    id: "discover",
    num: "01",
    title: "Discover",
    line: "We learn your goals, your audience and what they scroll past.",
    image: "/process/process-1.webp",
    imageAlt:
      "Matte black and burnt orange magnifying glass on a warm cream surface",
    timecode: "00:01",
    chipClass: "bg-orange text-black border-orange",
    badgeClass: "bg-orange text-black",
    titleColorClass: "text-orange",
    underlineHex: "#D85A24",
  },
  {
    id: "strategize",
    num: "02",
    title: "Strategize",
    line: "Research becomes a direction, a script and a calendar.",
    image: "/process/process-2.webp",
    imageAlt:
      "Accordion-folded strategy map with cobalt, violet, teal blocks and orange route line",
    timecode: "00:02",
    chipClass: "bg-violet text-cream border-violet",
    badgeClass: "bg-violet text-cream",
    titleColorClass: "text-violet",
    underlineHex: "#6844B8",
  },
  {
    id: "create",
    num: "03",
    title: "Create",
    line: "Lights on. Shoots, design and builds happen here.",
    image: "/process/process-3.webp",
    imageAlt:
      "Cinema camera rig with top handle beside teal, violet and orange studio shapes",
    timecode: "00:03",
    chipClass: "bg-teal text-cream border-teal",
    badgeClass: "bg-teal text-cream",
    titleColorClass: "text-teal",
    underlineHex: "#167D68",
  },
  {
    id: "refine",
    num: "04",
    title: "Refine",
    line: "We cut, grade and tighten it with your feedback.",
    image: "/process/process-4.webp",
    imageAlt:
      "Matte black editing scissors with burnt orange accents on a warm cream surface",
    timecode: "00:04",
    chipClass: "bg-cobalt text-cream border-cream",
    badgeClass: "bg-cobalt text-cream",
    titleColorClass: "text-cobalt",
    underlineHex: "#2859B8",
  },
  {
    id: "launch-grow",
    num: "05",
    title: "Launch & Grow",
    line: "It goes live, we measure it, and we improve the next one.",
    image: "/process/process-5.webp",
    imageAlt:
      "Wooden toy rocket in charcoal, orange, cream, violet and teal",
    timecode: "00:05",
    chipClass: "bg-cream text-charcoal border-cream",
    badgeClass: "bg-charcoal text-cream",
    titleColorClass: "text-charcoal",
    underlineHex: "#D85A24",
  },
];
