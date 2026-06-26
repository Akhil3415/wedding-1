import { motion } from "framer-motion";
import { Divider } from "./Divider";

const events = [
  { name: "Mehendi", date: "11 Feb 2027", time: "11:00 AM", venue: "Sheesh Mahal Lawn", icon: "🌿", color: "from-[#7d9b5a] to-[#3f5a24]" },
  { name: "Haldi", date: "12 Feb 2027", time: "10:00 AM", venue: "Courtyard Pavilion", icon: "☀", color: "from-[#f0b740] to-[#a86d10]" },
  { name: "Sangeet", date: "13 Feb 2027", time: "7:00 PM", venue: "Crystal Ballroom", icon: "♫", color: "from-[#c14b5b] to-[#6a1a28]" },
  { name: "Wedding Ceremony", date: "14 Feb 2027", time: "10:00 AM", venue: "Royal Mandap", icon: "❀", color: "from-[#d4a64a] to-[#8a5a1b]" },
  { name: "Reception", date: "14 Feb 2027", time: "8:00 PM", venue: "Lakeside Terrace", icon: "✦", color: "from-[#a86d10] to-[#3a0d12]" },
];

export function Events() {
  return (
    <section id="events" className="relative py-20 sm:py-28 px-4 bg-ivory">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <p className="font-script text-3xl sm:text-4xl text-gold-gradient">Festivities</p>
          <h2 className="font-display text-3xl sm:text-5xl text-maroon mt-2">Wedding Events</h2>
          <Divider />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {events.map((e, i) => (
            <motion.article
              key={e.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative rounded-3xl overflow-hidden glass-card p-6 sm:p-8 hover:-translate-y-2 transition-transform duration-500"
            >
              {/* Colored aura */}
              <div className={`absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-30 blur-3xl bg-gradient-to-br ${e.color}`} />

              <div className="relative flex items-center justify-between">
                <span className="text-4xl text-gold-deep">{e.icon}</span>
                <span className="font-serif italic text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  Event {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="relative font-display text-2xl sm:text-3xl text-maroon mt-4">{e.name}</h3>
              <div className="ornate-divider my-4" />
              <dl className="relative space-y-1.5 font-serif text-maroon-deep/85">
                <Row k="Date" v={e.date} />
                <Row k="Time" v={e.time} />
                <Row k="Venue" v={e.venue} />
              </dl>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-xs uppercase tracking-[0.2em] text-gold-deep">{k}</dt>
      <dd className="text-right">{v}</dd>
    </div>
  );
}
