import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Divider } from "./Divider";

const TARGET = new Date("2027-02-14T10:00:00+05:30").getTime();

function diff(now: number) {
  const t = Math.max(0, TARGET - now);
  return {
    d: Math.floor(t / 86_400_000),
    h: Math.floor((t / 3_600_000) % 24),
    m: Math.floor((t / 60_000) % 60),
    s: Math.floor((t / 1000) % 60),
  };
}

export function Countdown() {
  const [t, setT] = useState(() => diff(Date.now()));

  useEffect(() => {
    const id = setInterval(() => setT(diff(Date.now())), 1000);
    return () => clearInterval(id);
  }, []);

  const blocks: { label: string; value: number }[] = [
    { label: "Days", value: t.d },
    { label: "Hours", value: t.h },
    { label: "Minutes", value: t.m },
    { label: "Seconds", value: t.s },
  ];

  return (
    <section id="countdown" className="relative py-20 sm:py-28 px-4 bg-[image:var(--gradient-royal)] text-ivory overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_30%,#f1d27a,transparent_50%),radial-gradient(circle_at_70%_70%,#c14b5b,transparent_50%)]" />

      <div className="relative max-w-4xl mx-auto text-center">
        <p className="font-script text-3xl sm:text-4xl text-gold-gradient">Counting Down</p>
        <h2 className="font-display text-3xl sm:text-5xl mt-2">Until We Say "Forever"</h2>
        <Divider />

        <div className="mt-10 grid grid-cols-4 gap-3 sm:gap-6">
          {blocks.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-dark rounded-2xl px-3 py-5 sm:py-8 relative overflow-hidden"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
              <div className="font-display text-3xl sm:text-5xl shimmer-text tabular-nums">
                {String(b.value).padStart(2, "0")}
              </div>
              <div className="font-serif uppercase tracking-[0.25em] text-[10px] sm:text-xs text-ivory/70 mt-2">
                {b.label}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 font-serif italic text-ivory/70">14th February 2027 · The Leela Palace · Udaipur</p>
      </div>
    </section>
  );
}
