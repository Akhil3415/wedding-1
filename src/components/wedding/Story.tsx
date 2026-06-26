import { motion } from "framer-motion";
import { Divider } from "./Divider";

const milestones = [
  {
    date: "August 2021",
    title: "The First Glance",
    body: "A college fest in Jaipur. Across a crowded courtyard, his quiet smile met her bold laugh.",
  },
  {
    date: "February 2022",
    title: "Endless Conversations",
    body: "Two strangers became inseparable over chai, late-night calls and shared playlists.",
  },
  {
    date: "December 2023",
    title: "Meeting the Families",
    body: "Diwali in Delhi. Lights, laughter, blessings — and one approving nod from Dadi.",
  },
  {
    date: "October 2025",
    title: "The Proposal",
    body: "On a starlit terrace in Udaipur, with the lake mirroring the moon, he asked. She said yes.",
  },
  {
    date: "February 2027",
    title: "Forever Begins",
    body: "Seven steps, one promise. We invite you to witness the beginning of always.",
  },
];

export function Story() {
  return (
    <section id="story" className="relative py-20 sm:py-28 px-4 bg-ivory-warm">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <p className="font-script text-3xl sm:text-4xl text-gold-gradient">Our Journey</p>
          <h2 className="font-display text-3xl sm:text-5xl text-maroon mt-2">Our Love Story</h2>
          <Divider />
        </div>

        <div className="relative mt-10">
          {/* Central line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold to-transparent" />

          <ol className="space-y-10 sm:space-y-16">
            {milestones.map((m, i) => {
              const left = i % 2 === 0;
              return (
                <motion.li
                  key={m.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7 }}
                  className={`relative pl-12 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-10 ${left ? "" : "sm:[&>*:first-child]:col-start-2"}`}
                >
                  {/* Dot */}
                  <span className="absolute left-4 sm:left-1/2 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-[image:var(--gradient-gold)] ring-4 ring-ivory shadow-[var(--glow-gold)]" />

                  <div className={`glass-card rounded-2xl p-5 sm:p-6 ${left ? "sm:text-right" : ""}`}>
                    <p className="font-script text-xl text-gold-deep">{m.date}</p>
                    <h3 className="font-display text-xl sm:text-2xl text-maroon mt-1">{m.title}</h3>
                    <p className="font-serif text-maroon-deep/80 mt-2 italic leading-relaxed">{m.body}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
