// Stylized Ganesh Ji silhouette in gold. Decorative; not religiously prescriptive.
export function GaneshSymbol({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-label="Ganesh Ji blessing symbol"
      role="img"
    >
      <defs>
        <radialGradient id="ganesh-glow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fde6a4" />
          <stop offset="55%" stopColor="#d4a64a" />
          <stop offset="100%" stopColor="#8a5a1b" />
        </radialGradient>
        <linearGradient id="ganesh-stroke" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#f7e3a1" />
          <stop offset="100%" stopColor="#a87326" />
        </linearGradient>
      </defs>

      {/* Outer ornate halo */}
      <circle cx="100" cy="100" r="92" fill="none" stroke="url(#ganesh-stroke)" strokeWidth="0.8" opacity="0.6" />
      <circle cx="100" cy="100" r="86" fill="none" stroke="url(#ganesh-stroke)" strokeWidth="0.4" strokeDasharray="2 4" opacity="0.7" />

      {/* Sun rays */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 360) / 24;
        return (
          <line
            key={i}
            x1="100"
            y1="100"
            x2="100"
            y2="14"
            stroke="url(#ganesh-stroke)"
            strokeWidth={i % 2 === 0 ? 0.6 : 0.3}
            opacity={0.35}
            transform={`rotate(${angle} 100 100)`}
          />
        );
      })}

      {/* Lotus base */}
      <g fill="url(#ganesh-glow)" opacity="0.95">
        <path d="M60 162 Q100 138 140 162 Q120 178 100 178 Q80 178 60 162z" />
        <path d="M70 168 Q100 150 130 168" fill="none" stroke="url(#ganesh-stroke)" strokeWidth="0.8" />
      </g>

      {/* Crown */}
      <path
        d="M78 56 Q88 36 100 30 Q112 36 122 56 Q120 60 100 62 Q80 60 78 56z"
        fill="url(#ganesh-glow)"
      />
      <circle cx="100" cy="34" r="2.5" fill="#fff4cf" />

      {/* Head */}
      <ellipse cx="100" cy="86" rx="34" ry="32" fill="url(#ganesh-glow)" />

      {/* Ears (fan-like) */}
      <path d="M64 80 Q44 72 42 96 Q44 112 66 108 z" fill="url(#ganesh-glow)" />
      <path d="M136 80 Q156 72 158 96 Q156 112 134 108 z" fill="url(#ganesh-glow)" />

      {/* Tusks */}
      <path d="M92 108 Q94 120 98 122" stroke="#fff4cf" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M108 108 Q106 118 102 119" stroke="#fff4cf" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Trunk curl */}
      <path
        d="M100 100 Q100 122 88 128 Q76 132 80 144 Q86 152 96 146"
        stroke="url(#ganesh-stroke)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Tilak */}
      <path d="M99 60 L101 60 L100 72 z" fill="#c14b5b" />

      {/* Eyes */}
      <circle cx="88" cy="84" r="2" fill="#3a0d12" />
      <circle cx="112" cy="84" r="2" fill="#3a0d12" />

      {/* Body hint / shoulders */}
      <path
        d="M58 138 Q100 124 142 138 Q146 152 142 162 Q100 150 58 162 Q54 152 58 138z"
        fill="url(#ganesh-glow)"
        opacity="0.9"
      />
    </svg>
  );
}
