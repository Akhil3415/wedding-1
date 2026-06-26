import { motion } from "framer-motion";
import { GaneshSymbol } from "./GaneshSymbol";
import heroBg from "@/assets/hero-bg.jpg";

export function Welcome({ onOpen }: { onOpen: () => void }) {
  return (
    <section
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center px-4"
      id="welcome"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(58,13,18,0.78), rgba(36,8,12,0.92)), url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Vignette glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(245,200,90,0.18),transparent_60%)]" />

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="font-script text-3xl sm:text-4xl text-gold-gradient mb-4"
        >
          Shubh Vivah
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="mx-auto"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="mx-auto w-40 sm:w-56"
          >
            <GaneshSymbol className="w-full h-auto drop-shadow-[0_0_40px_rgba(245,200,90,0.55)]" />
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="font-display text-4xl sm:text-6xl text-ivory mt-6 tracking-wide"
        >
          Aanya <span className="font-script text-gold text-5xl sm:text-7xl align-middle px-2">&</span> Arjun
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="font-serif italic text-ivory/80 text-lg sm:text-xl mt-4"
        >
          Together with their families, request the pleasure of your company
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-10 flex flex-col items-center gap-3"
        >
          <button
            onClick={onOpen}
            className="group relative px-10 py-4 rounded-full font-display tracking-[0.25em] text-sm text-maroon-deep
                       bg-[image:var(--gradient-gold)] shadow-[var(--glow-gold)]
                       transition-transform duration-300 hover:scale-[1.04] active:scale-95 animate-pulse-glow"
          >
            <span className="relative z-10">OPEN INVITATION</span>
            <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <p className="text-ivory/60 text-xs tracking-[0.3em] mt-2">14 . 02 . 2027</p>
        </motion.div>
      </div>

      {/* Floating corners */}
      <CornerFiligree className="top-6 left-6 rotate-0" />
      <CornerFiligree className="top-6 right-6 rotate-90" />
      <CornerFiligree className="bottom-6 left-6 -rotate-90" />
      <CornerFiligree className="bottom-6 right-6 rotate-180" />
    </section>
  );
}

function CornerFiligree({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`absolute w-14 h-14 sm:w-20 sm:h-20 opacity-70 ${className}`}
      aria-hidden
    >
      <defs>
        <linearGradient id="c-g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#f1d27a" />
          <stop offset="100%" stopColor="#a87326" />
        </linearGradient>
      </defs>
      <path
        d="M4 4 L40 4 M4 4 L4 40 M4 4 Q24 24 40 40 M14 4 Q24 14 14 24 M4 14 Q14 24 24 14"
        stroke="url(#c-g)"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="4" cy="4" r="2.5" fill="url(#c-g)" />
    </svg>
  );
}
