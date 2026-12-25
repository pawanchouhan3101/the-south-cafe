import type { Illustration } from "@/lib/menu";

/** Drawn plates for dishes where we have no matching photograph (rather than a misleading one). */
export function DishIllustration({ kind }: { kind: Illustration }) {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label={kind === "uttapam" ? "Illustration of uttapam" : "Illustration of Manchurian"}>
      <defs>
        <radialGradient id={`bg-${kind}`} cx="50%" cy="45%" r="70%">
          <stop offset="0%" stopColor={kind === "uttapam" ? "#4a3020" : "#3b2a1b"} />
          <stop offset="100%" stopColor="#17110e" />
        </radialGradient>
        <radialGradient id={`plate-${kind}`} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#f2efe9" />
          <stop offset="70%" stopColor="#b9b5ad" />
          <stop offset="100%" stopColor="#8d887f" />
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill={`url(#bg-${kind})`} />
      <ellipse cx="200" cy="222" rx="168" ry="150" fill="#000" opacity="0.35" />
      <circle cx="200" cy="205" r="160" fill={`url(#plate-${kind})`} />
      <circle cx="200" cy="205" r="140" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" />
      {kind === "uttapam" ? <Uttapam /> : <Manchurian />}
    </svg>
  );
}

function Uttapam() {
  const toppings: [number, number, string, number][] = [
    [170, 170, "#d63a1f", 12], [230, 160, "#d63a1f", 10], [250, 220, "#d63a1f", 11], [160, 240, "#d63a1f", 9],
    [200, 200, "#7a3f8f", 8], [185, 140, "#7a3f8f", 7], [245, 185, "#7a3f8f", 8], [210, 255, "#7a3f8f", 7],
    [150, 205, "#3e8a2a", 7], [225, 235, "#3e8a2a", 6], [205, 165, "#3e8a2a", 6], [265, 245, "#3e8a2a", 6],
  ];
  return (
    <g>
      <circle cx="205" cy="200" r="112" fill="#e2a44a" />
      <circle cx="205" cy="200" r="112" fill="none" stroke="#b86b24" strokeWidth="6" strokeDasharray="4 7" opacity="0.7" />
      <circle cx="205" cy="200" r="96" fill="#eab65a" opacity="0.6" />
      {toppings.map(([x, y, c, r], i) => (
        <rect key={i} x={x - r} y={y - r / 2} width={r * 2} height={r} rx={r / 2} fill={c} transform={`rotate(${i * 37} ${x} ${y})`} />
      ))}
      <circle cx="320" cy="300" r="24" fill="#efe6c6" />
      <circle cx="315" cy="295" r="4" fill="#3e8a2a" />
    </g>
  );
}

function Manchurian() {
  const balls: [number, number][] = [[165, 175], [225, 165], [195, 215], [255, 215], [150, 235], [215, 260], [270, 160]];
  return (
    <g>
      <ellipse cx="205" cy="210" rx="120" ry="104" fill="#5a1d0f" />
      <ellipse cx="205" cy="205" rx="108" ry="92" fill="#7d2a12" opacity="0.9" />
      {balls.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="28" fill="#8a3a14" />
          <circle cx={x - 7} cy={y - 8} r="10" fill="#c26a2c" opacity="0.7" />
        </g>
      ))}
      {[[180, 150], [240, 240], [140, 205], [260, 190], [200, 285]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="22" height="5" rx="2.5" fill="#5fae3a" transform={`rotate(${i * 50} ${x} ${y})`} />
      ))}
    </g>
  );
}
