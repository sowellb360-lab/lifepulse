import confetti from "canvas-confetti";

const COLORS = ["#00A6FB", "#00D4FF", "#7BE495", "#FF4D9D", "#FFB020", "#7C5CFF"];

// Small bubble burst for finishing one thing.
export function burst(origin = { x: 0.5, y: 0.7 }) {
  if (typeof window === "undefined") return;
  confetti({
    particleCount: 40,
    spread: 55,
    startVelocity: 26,
    gravity: 0.9,
    scalar: 0.75,
    ticks: 110,
    colors: COLORS,
    origin,
    disableForReducedMotion: true,
  });
}

// Big celebration for a goal reached.
export function celebrate() {
  if (typeof window === "undefined") return;
  const base = { colors: COLORS, disableForReducedMotion: true };
  confetti({ ...base, particleCount: 110, spread: 85, origin: { x: 0.5, y: 0.65 } });
  setTimeout(() => confetti({ ...base, particleCount: 70, angle: 60, spread: 70, origin: { x: 0, y: 0.75 } }), 160);
  setTimeout(() => confetti({ ...base, particleCount: 70, angle: 120, spread: 70, origin: { x: 1, y: 0.75 } }), 220);
}