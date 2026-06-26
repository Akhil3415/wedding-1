import { useMemo } from "react";

// Floating flower petals across the viewport (purely decorative).
export function Petals({ count = 18, zIndex = 5 }: { count?: number; zIndex?: number }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        const size = 10 + Math.random() * 18;
        return {
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 12,
          duration: 10 + Math.random() * 12,
          drift: (Math.random() - 0.5) * 200,
          size,
          rotate: Math.random() * 360,
          hue: Math.random() > 0.5 ? "marigold" : "rose",
        };
      }),
    [count],
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex }}
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="animate-petal absolute top-0 block"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            ["--drift" as string]: `${p.drift}px`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        >
          <Petal hue={p.hue as "marigold" | "rose"} />
        </span>
      ))}
    </div>
  );
}

function Petal({ hue }: { hue: "marigold" | "rose" }) {
  const colors =
    hue === "marigold"
      ? { a: "#f5b452", b: "#d97706", c: "#b45309" }
      : { a: "#f3a8b0", b: "#c14b5b", c: "#7a1f2b" };
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-sm">
      <defs>
        <radialGradient id={`pg-${hue}`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor={colors.a} />
          <stop offset="60%" stopColor={colors.b} />
          <stop offset="100%" stopColor={colors.c} />
        </radialGradient>
      </defs>
      <path
        d="M12 2C8 6 4 10 6 16c1.5 4.5 6 6 6 6s4.5-1.5 6-6c2-6-2-10-6-14z"
        fill={`url(#pg-${hue})`}
        opacity={0.85}
      />
    </svg>
  );
}
