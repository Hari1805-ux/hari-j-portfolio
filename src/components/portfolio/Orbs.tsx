import { useEffect, useRef } from "react";

const ORBS = [
  { color: "var(--orb-blue)", size: 520, top: "-10%", left: "-8%", depth: 0.04 },
  { color: "var(--orb-pink)", size: 420, top: "20%", left: "75%", depth: 0.06 },
  { color: "var(--orb-mint)", size: 460, top: "55%", left: "-12%", depth: 0.05 },
  { color: "var(--orb-lavender)", size: 380, top: "70%", left: "60%", depth: 0.07 },
  { color: "var(--orb-amber)", size: 340, top: "110%", left: "20%", depth: 0.05 },
  { color: "var(--orb-blue)", size: 380, top: "145%", left: "70%", depth: 0.06 },
  { color: "var(--orb-pink)", size: 360, top: "190%", left: "-10%", depth: 0.05 },
  { color: "var(--orb-lavender)", size: 420, top: "230%", left: "55%", depth: 0.07 },
];

export default function Orbs() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const root = ref.current;
      if (!root) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      root.querySelectorAll<HTMLElement>(".orb").forEach((el) => {
        const d = Number(el.dataset.depth ?? 0.04);
        el.style.transform = `translate3d(${x * d * 100}px, ${y * d * 100}px, 0)`;
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {ORBS.map((o, i) => (
        <div
          key={i}
          className="orb"
          data-depth={o.depth}
          style={{
            width: o.size,
            height: o.size,
            top: o.top,
            left: o.left,
            background: o.color,
          }}
        />
      ))}
    </div>
  );
}