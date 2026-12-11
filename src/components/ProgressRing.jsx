export default function ProgressRing({
  value = 0,
  size = 58,
  stroke = 7,
  color = "#7C3AED",
  track = "#F1EAFE",
  label,
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.max(0, Math.min(100, value));
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset .7s cubic-bezier(.2,.9,.3,1)" }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-heading text-[13px] font-extrabold" style={{ color }}>
        {label ?? `${pct}%`}
      </span>
    </div>
  );
}