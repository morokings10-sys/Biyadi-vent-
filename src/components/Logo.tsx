/** Logo vectoriel inspiré de l'emblème fourni : écusson « B » et couronne de laurier dorés sur fond sombre. */
export function LogoMark({ size = 44 }: { size?: number }) {
  const gold = "#C8912E";
  const leaves = Array.from({ length: 7 }, (_, i) => {
    const a = (105 + i * 19) * (Math.PI / 180);
    const x = 32 + 25 * Math.cos(a);
    const y = 32 + 25 * Math.sin(a);
    return { x, y, rot: (a * 180) / Math.PI + 90 - 28 };
  });
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Biyadi Event" className="shrink-0">
      <circle cx="32" cy="32" r="31" fill="#17100b" stroke={gold} strokeWidth="1.2" />
      {leaves.map((l, i) => (
        <g key={i} fill={gold}>
          <ellipse cx={l.x} cy={l.y} rx="4.4" ry="1.8" transform={`rotate(${l.rot} ${l.x} ${l.y})`} />
          <ellipse cx={64 - l.x} cy={l.y} rx="4.4" ry="1.8" transform={`rotate(${-l.rot - 180 + 360} ${64 - l.x} ${l.y})`} />
        </g>
      ))}
      <path d="M23 21h18v14.5c0 6-5 9-9 10.5-4-1.5-9-4.5-9-10.5z" fill="#17100b" stroke={gold} strokeWidth="1.4" />
      <path d="M26 15.5l2.5 2.5 3.5-4.2 3.5 4.2 2.5-2.5-1 4.5h-10z" fill={gold} />
      <text x="32" y="38" textAnchor="middle" fontFamily="Playfair Display, serif" fontWeight="700" fontSize="17" fill={gold}>
        B
      </text>
    </svg>
  );
}

export function Logo({ size = 44 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-bold tracking-[0.16em] text-caramel" style={{ fontFamily: "'Playfair Display', serif" }}>
          BIYADI
        </span>
        <span className="mt-1 text-[0.62rem] font-semibold tracking-[0.42em] text-caramel/90" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          EVENT
        </span>
      </span>
    </span>
  );
}
