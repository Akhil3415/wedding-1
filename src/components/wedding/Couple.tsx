import { motion } from "framer-motion";
import { Divider } from "./Divider";
import bride from "@/assets/bride.jpg";
import groom from "@/assets/groom.jpg";

export function Couple() {
  return (
    <section id="couple" className="relative py-20 sm:py-28 px-4 bg-ivory">
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-script text-3xl sm:text-4xl text-gold-gradient">The Bride & Groom</p>
        <h2 className="font-display text-3xl sm:text-5xl text-maroon mt-2">A Union of Two Souls</h2>
        <Divider />

        <div className="grid sm:grid-cols-2 gap-12 sm:gap-16 mt-10">
          <PersonCard
            name="Aanya Sharma"
            role="The Bride"
            note="Daughter of Mr. & Mrs. Rakesh Sharma"
            quote="She carries grace like morning light on marigolds."
            image={bride}
            delay={0}
          />
          <PersonCard
            name="Arjun Singh"
            role="The Groom"
            note="Son of Mr. & Mrs. Vikram Singh"
            quote="He walks with the quiet courage of an old kingdom."
            image={groom}
            delay={0.15}
          />
        </div>
      </div>
    </section>
  );
}

function PersonCard({
  name,
  role,
  note,
  quote,
  image,
  delay,
}: {
  name: string;
  role: string;
  note: string;
  quote: string;
  image: string;
  delay: number;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay }}
      className="flex flex-col items-center"
    >
      <div className="relative">
        {/* Ornate frame */}
        <div className="absolute -inset-3 rounded-[40%_60%_45%_55%/55%_45%_55%_45%] bg-[image:var(--gradient-gold)] blur-[2px] opacity-90" />
        <div className="absolute -inset-1.5 rounded-[40%_60%_45%_55%/55%_45%_55%_45%] bg-ivory" />
        <div className="relative w-56 h-72 sm:w-64 sm:h-80 overflow-hidden rounded-[40%_60%_45%_55%/55%_45%_55%_45%] ring-2 ring-gold/70 shadow-[var(--shadow-royal)] animate-float-slow">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-700"
          />
        </div>
      </div>

      <figcaption className="mt-8 text-center">
        <p className="font-script text-2xl text-gold-deep">{role}</p>
        <h3 className="font-display text-2xl sm:text-3xl text-maroon mt-1">{name}</h3>
        <p className="font-serif italic text-muted-foreground mt-2 text-sm">{note}</p>
        <p className="font-serif italic text-maroon-deep/80 mt-4 max-w-xs mx-auto">"{quote}"</p>
      </figcaption>
    </motion.figure>
  );
}
