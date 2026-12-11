import { Dumbbell, Sparkles, HeartPulse, Briefcase, PartyPopper } from "lucide-react";

export const CATEGORIES = [
  {
    key: "fitness",
    label: "Fitness",
    icon: Dumbbell,
    color: "#FF3D77",
    soft: "#FFE6EE",
    ink: "#9D0B3C",
    blurb: "Move, sweat, get stronger.",
  },
  {
    key: "life",
    label: "Life",
    icon: Sparkles,
    color: "#8B5CF6",
    soft: "#EFE8FF",
    ink: "#4C1D95",
    blurb: "The everyday bits that hold it together.",
  },
  {
    key: "health",
    label: "Health",
    icon: HeartPulse,
    color: "#06B98A",
    soft: "#DCFBF1",
    ink: "#046B52",
    blurb: "Sleep, food, mood and recovery.",
  },
  {
    key: "work",
    label: "Work",
    icon: Briefcase,
    color: "#FF9F1C",
    soft: "#FFF1DA",
    ink: "#955200",
    blurb: "Deep focus and the things you ship.",
  },
  {
    key: "play",
    label: "Play",
    icon: PartyPopper,
    color: "#22B8F0",
    soft: "#DDF3FE",
    ink: "#0B5C7A",
    blurb: "Fun, friends and proper time off.",
  },
];

export const CATEGORY_KEYS = CATEGORIES.map((c) => c.key);

export function getCategory(key) {
  return CATEGORIES.find((c) => c.key === key) || CATEGORIES[0];
}