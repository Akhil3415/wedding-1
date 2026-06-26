import { motion } from "framer-motion";
import { Divider } from "./Divider";

const venues = [
  {
    title: "Wedding Ceremony",
    name: "The Leela Palace, Udaipur",
    address: "Lake Pichola, Udaipur, Rajasthan 313001",
    time: "14 Feb 2027 · 10:00 AM",
  },
  {
    title: "Reception",
    name: "Lakeside Terrace, The Leela",
    address: "Lake Pichola, Udaipur, Rajasthan 313001",
    time: "14 Feb 2027 · 8:00 PM",
  },
];

export function Venue() {
  return (
    <section id="venue" className="relative py-20 sm:py-28 px-4 bg-ivory">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <p className="font-script text-3xl sm:text-4xl text-gold-gradient">Where</p>
          <h2 className="font-display text-3xl sm:text-5xl text-maroon mt-2">The Venue</h2>
          <Divider />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden gold-border shadow-[var(--shadow-royal)] min-h-[320px]"
          >
            <iframe
              title="Venue map"
              src="https://www.google.com/maps?q=The+Leela+Palace+Udaipur&output=embed"
              className="w-full h-full min-h-[320px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <div className="space-y-5">
            {venues.map((v, i) => (
              <motion.article
                key={v.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 sm:p-8"
              >
                <p className="font-script text-xl text-gold-deep">{v.title}</p>
                <h3 className="font-display text-2xl text-maroon mt-1">{v.name}</h3>
                <div className="ornate-divider my-3" />
                <p className="font-serif italic text-maroon-deep/80">{v.address}</p>
                <p className="font-serif mt-2 text-maroon-deep">{v.time}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.name)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex mt-4 items-center gap-2 px-5 py-2 rounded-full bg-[image:var(--gradient-gold)] text-maroon-deep font-display text-xs tracking-[0.25em] shadow-[var(--shadow-gold)] hover:scale-[1.04] transition"
                >
                  GET DIRECTIONS →
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
