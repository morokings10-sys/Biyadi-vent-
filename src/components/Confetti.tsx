import { useEffect, useMemo, useRef, useState } from "react";

const colors = ["#C8912E", "#E8A7A1", "#7A8F3C", "#F4D58D", "#FFFFFF", "#B3392F"];

/** Confettis discrets : uniquement dans l'espace Anniversaires, seulement quand il est visible. */
export function Confetti() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const pieces = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        left: (i * 97) % 100,
        delay: -((i * 1.37) % 9),
        dur: 9 + ((i * 7) % 6),
        dx: ((i % 5) - 2) * 18,
        color: colors[i % colors.length],
        rot: (i * 37) % 90,
      })),
    []
  );

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {on &&
        pieces.map((p, i) => (
          <span
            key={i}
            className="confetti-piece"
            style={{
              left: `${p.left}%`,
              background: p.color,
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.delay}s`,
              transform: `rotate(${p.rot}deg)`,
              ["--dx" as string]: `${p.dx}px`,
            }}
          />
        ))}
    </div>
  );
}
