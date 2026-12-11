import {
  Bike,
  Book,
  Briefcase,
  Coffee,
  Dumbbell,
  GraduationCap,
  HeartPulse,
  Leaf,
  Moon,
  Music,
  Palette,
  PartyPopper,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

export const PALETTE = {
  pink: { color: "#FF4D9D", soft: "#FFE3F1", ink: "#A3005C" },
  purple: { color: "#7C5CFF", soft: "#EDE8FF", ink: "#3B1E9E" },
  green: { color: "#22C55E", soft: "#DCFCE7", ink: "#14532D" },
  orange: { color: "#FFB020", soft: "#FFF3D6", ink: "#8A5200" },
  blue: { color: "#1E90FF", soft: "#DCEBFF", ink: "#0B4A8F" },
  rose: { color: "#FF5C7A", soft: "#FFE4EA", ink: "#8A1230" },
  teal: { color: "#00C2A8", soft: "#D6FBF4", ink: "#05645A" },
  indigo: { color: "#4F6BFF", soft: "#E4E9FF", ink: "#1E2C8F" },
};

export const COLOR_OPTIONS = Object.keys(PALETTE);

export const AREA_ICONS = {
  Dumbbell,
  Sparkles,
  HeartPulse,
  Briefcase,
  PartyPopper,
  Book,
  Coffee,
  Users,
  Music,
  Leaf,
  Bike,
  Wallet,
  Moon,
  Palette,
  GraduationCap,
};

export const ICON_OPTIONS = Object.keys(AREA_ICONS);

export const FALLBACK_STYLE = PALETTE.purple;

export const DEFAULT_AREAS = [
  {
    name: "Fitness",
    slug: "fitness",
    icon: "Dumbbell",
    color: "pink",
    blurb: "Move, sweat, get stronger.",
    hours: 1.5,
    sort_order: 0,
  },
  {
    name: "Life",
    slug: "life",
    icon: "Sparkles",
    color: "purple",
    blurb: "The everyday bits that hold it together.",
    hours: 1.5,
    sort_order: 1,
  },
  {
    name: "Health",
    slug: "health",
    icon: "HeartPulse",
    color: "green",
    blurb: "Sleep, food, mood and recovery.",
    hours: 2,
    sort_order: 2,
  },
  {
    name: "Work",
    slug: "work",
    icon: "Briefcase",
    color: "orange",
    blurb: "Deep focus and the things you ship.",
    hours: 7,
    sort_order: 3,
  },
  {
    name: "Play",
    slug: "play",
    icon: "PartyPopper",
    color: "blue",
    blurb: "Fun, friends and proper time off.",
    hours: 2,
    sort_order: 4,
  },
];

export function slugify(name) {
  const slug = String(name || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return slug || "area";
}

// Turns a stored area record into the shape the UI components use.
export function resolveArea(record) {
  const palette = PALETTE[record?.color] || FALLBACK_STYLE;
  return {
    id: record?.id,
    key: record?.slug || "",
    label: record?.name || "Untitled area",
    blurb: record?.blurb || "",
    hours: Number(record?.hours) || 0,
    icon: AREA_ICONS[record?.icon] || Sparkles,
    ...palette,
  };
}

// Neutral stand-in so a task pointing at a missing area still renders.
export function ghostArea(key) {
  return {
    id: null,
    key: key || "",
    label: key ? key.replace(/-/g, " ") : "Unassigned",
    blurb: "",
    hours: 0,
    icon: Sparkles,
    ...FALLBACK_STYLE,
  };
}