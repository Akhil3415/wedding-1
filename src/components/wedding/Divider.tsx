// Small reusable ornamental divider with gold filigree.
export function Divider({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-4 my-6 sm:my-10 text-gold">
      <Sprig />
      {label ? (
        <span className="font-script text-2xl sm:text-3xl text-gold-gradient whitespace-nowrap">
          {label}
        </span>
      ) : (
        <Diamond />
      )}
      <Sprig flip />
    </div>
  );
}

function Sprig({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 20"
      className={`h-4 w-24 sm:w-40 ${flip ? "scale-x-[-1]" : ""}`}
      aria-hidden
    >
      <defs>
        <linearGradient id={`sprig-${flip ? "r" : "l"}`} x1="0" x2="1">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="60%" stopColor="#c9a24a" />
          <stop offset="100%" stopColor="#f1d27a" />
        </linearGradient>
      </defs>
      <path
        d="M2 10 H100"
        stroke={`url(#sprig-${flip ? "r" : "l"})`}
        strokeWidth="1"
        fill="none"
      />
      <circle cx="108" cy="10" r="3" fill="#d4a64a" />
      <circle cx="115" cy="10" r="1.5" fill="#f1d27a" />
    </svg>
  );
}

function Diamond() {
  return (
    <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden>
      <path d="M8 0 L16 8 L8 16 L0 8z" fill="#c9a24a" />
    </svg>
  );
}
