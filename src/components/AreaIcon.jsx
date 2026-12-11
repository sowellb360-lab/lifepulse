import { Sparkles } from "lucide-react";

const SIZES = {
  xs: { box: "h-7 w-7", icon: "h-3.5 w-3.5" },
  sm: { box: "h-8 w-8", icon: "h-4 w-4" },
  md: { box: "h-10 w-10", icon: "h-5 w-5" },
  lg: { box: "h-12 w-12", icon: "h-6 w-6" },
  xl: { box: "h-16 w-16", icon: "h-8 w-8" },
};

const toRgb = (hex) => {
  const clean = String(hex || "#7C5CFF").replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
};

// Mixes an area colour toward white (target 255) or black (target 0).
const mix = (hex, target, weight) => {
  const { r, g, b } = toRgb(hex);
  const blend = (channel) => Math.round(channel + (target - channel) * weight);
  return `rgb(${blend(r)} ${blend(g)} ${blend(b)})`;
};

// Glossy, circular bubble holding an area's icon.
export default function AreaIcon({ area, icon, color, size = "md", className = "" }) {
  const Icon = icon || area?.icon || Sparkles;
  const base = color || area?.color || "#7C5CFF";
  const dims = SIZES[size] || SIZES.md;
  const tint = mix(base, 255, 0.42);
  const deep = mix(base, 0, 0.32);

  return (
    <span
      className={`relative flex shrink-0 items-center justify-center rounded-full text-white ${dims.box} ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 22%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.5) 20%, rgba(255,255,255,0) 46%), radial-gradient(circle at 74% 90%, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0) 58%), linear-gradient(158deg, ${tint} 0%, ${base} 46%, ${deep} 100%)`,
        border: "2px solid rgba(255,255,255,0.92)",
        boxShadow: `inset 0 2px 5px rgba(255,255,255,0.6), inset 0 -8px 14px rgba(0,0,0,0.2), 0 12px 22px -10px ${base}`,
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[20%] top-[14%] h-1/4 w-1/4 rounded-full !bg-white/80 blur-[2px]"
      />
      <Icon
        className={`relative ${dims.icon}`}
        strokeWidth={2.6}
        style={{ filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.28))" }}
      />
    </span>
  );
}