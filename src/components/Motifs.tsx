/* Decorative technical motifs inspired by process diagrams, instrument scales and molecules.
   All are aria-hidden and purely visual. */

export function ProcessFlow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 600" fill="none" aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="pf-line" x1="0" x2="1">
          <stop offset="0" stopColor="#4EAAA5" stopOpacity="0" />
          <stop offset="0.35" stopColor="#4EAAA5" stopOpacity="0.55" />
          <stop offset="1" stopColor="#B9A6D8" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <path
        d="M-20 588 H640 C690 588 690 470 740 470 H860 C910 470 910 200 960 200 H1240"
        stroke="url(#pf-line)"
        strokeWidth="1.5"
      />
      <path
        d="M-20 588 H640 C690 588 690 470 740 470 H860 C910 470 910 200 960 200 H1240"
        stroke="#8FD3CE"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeDasharray="2 18"
        className="animate-dash"
      />
      {[
        [150, 588],
        [450, 588],
        [860, 470],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="5" fill="#10172A" stroke="#4EAAA5" strokeWidth="1.5" />
          <circle cx={x} cy={y} r="14" stroke="#4EAAA5" strokeOpacity="0.2" />
        </g>
      ))}
      <rect x="960" y="176" width="90" height="48" rx="8" stroke="#B9A6D8" strokeOpacity="0.35" />
      <path d="M975 210 l12 -12 l10 8 l14 -16 l14 10" stroke="#B9A6D8" strokeOpacity="0.5" strokeWidth="1.5" />
    </svg>
  );
}

/** Vertical instrument scale used beside the portrait frame. */
export function MeasureScale({ className = "", ticks = 41 }: { className?: string; ticks?: number }) {
  return (
    <svg className={className} viewBox={`0 0 24 ${ticks * 10}`} aria-hidden preserveAspectRatio="none">
      {Array.from({ length: ticks }).map((_, i) => {
        const major = i % 5 === 0;
        return (
          <line
            key={i}
            x1={major ? 0 : 10}
            x2="24"
            y1={i * 10 + 0.5}
            y2={i * 10 + 0.5}
            stroke="currentColor"
            strokeOpacity={major ? 0.7 : 0.3}
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
}

/** Benzene-like hexagonal ring. */
export function HexRing({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden>
      <path d="M100 10 178 55v90l-78 45-78-45V55z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M100 38 154 69v62l-54 31-54-31V69z" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" />
      {[
        [100, 10],
        [178, 55],
        [178, 145],
        [100, 190],
        [22, 145],
        [22, 55],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="currentColor" />
      ))}
    </svg>
  );
}

/** Corner brackets like an instrument viewfinder. */
export function Viewfinder({ className = "" }: { className?: string }) {
  const c = "absolute size-6 border-teal-400";
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <span className={`${c} -left-3 -top-3 border-l-2 border-t-2 rounded-tl-lg`} />
      <span className={`${c} -right-3 -top-3 border-r-2 border-t-2 rounded-tr-lg`} />
      <span className={`${c} -bottom-3 -left-3 border-b-2 border-l-2 rounded-bl-lg`} />
      <span className={`${c} -bottom-3 -right-3 border-b-2 border-r-2 rounded-br-lg`} />
    </div>
  );
}
