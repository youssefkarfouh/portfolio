// Small line drawings for the "How I work" principles. Pure SVG + CSS
// (see .art rules in globals.css): lines draw in on reveal, then loop gently.
import type { CSSProperties } from "react";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1, pathLength: 1 };
const d = (n: number) => ({ "--a": n }) as CSSProperties;

export function Art({ kind }: { kind: "layers" | "graph" | "pulse" }) {
  if (kind === "layers")
    return (
      <svg viewBox="0 0 120 80" className="art art-layers h-20 w-auto overflow-visible" aria-hidden>
        {[0, 1, 2].map((i) => (
          <g key={i} className="layer" style={d(i)}>
            <path {...stroke} className="draw" style={d(i)} d={`M60 ${10 + i * 16} 100 ${28 + i * 16} 60 ${46 + i * 16} 20 ${28 + i * 16}Z`} />
          </g>
        ))}
      </svg>
    );
  if (kind === "graph") {
    const pts = [[20, 40], [50, 15], [50, 65], [85, 30], [85, 55], [108, 40]];
    const edges = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [1, 4]];
    return (
      <svg viewBox="0 0 120 80" className="art art-graph h-20 w-auto overflow-visible" aria-hidden>
        {edges.map(([a, b], i) => (
          <line key={`${a}${b}`} {...stroke} className="draw" style={d(i * 0.5)} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} />
        ))}
        {pts.map(([x, y], i) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="4" className="node fill-paper" stroke="currentColor" style={d(i)} />
        ))}
      </svg>
    );
  }
  const main = "M4 40h22l8-24 12 48 10-36 8 20 6-8h46";
  return (
    <svg viewBox="0 0 120 80" className="art art-pulse h-20 w-auto overflow-visible" aria-hidden>
      <path {...stroke} className="draw" d={main} />
      <path {...stroke} className="draw" style={d(1)} opacity=".35" d="M4 52h22l8-12 12 24 10-18 8 10 6-4h46" />
      <path {...stroke} className="trace" strokeWidth={2} strokeLinecap="round" d={main} />
    </svg>
  );
}
