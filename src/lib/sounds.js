// Free bubbly sound effects (Mixkit Free License, https://mixkit.co).
// Files may live in src/assets/sounds (bundled) or public/sounds; both resolve.
const bundled = import.meta.glob("/src/assets/sounds/*.mp3", { eager: true, query: "?url", import: "default" });

const asset = (name) => bundled[`/src/assets/sounds/${name}.mp3`] || `/sounds/${name}.mp3`;

const SOURCES = {
  tap: asset("tap"),
  add: asset("add"),
  complete: asset("complete"),
  celebrate: asset("celebrate"),
};

const VOLUMES = { tap: 0.16, add: 0.3, complete: 0.38, celebrate: 0.5 };

let enabled = true;
const cache = new Map();

export function setSoundsEnabled(value) {
  enabled = value !== false;
}

export function playSound(name) {
  if (!enabled || typeof window === "undefined") return;
  const src = SOURCES[name];
  if (!src) return;
  try {
    let audio = cache.get(name);
    if (!audio) {
      audio = new Audio(src);
      audio.preload = "auto";
      cache.set(name, audio);
    }
    audio.currentTime = 0;
    audio.volume = VOLUMES[name] ?? 0.3;
    const played = audio.play();
    if (played && typeof played.catch === "function") played.catch(() => {});
  } catch {
    // Audio blocked or unsupported: the app simply stays quiet.
  }
}