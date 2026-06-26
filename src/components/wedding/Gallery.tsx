import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Divider } from "./Divider";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const images = [
  { src: g1, alt: "The couple by a palace arch at sunset" },
  { src: g2, alt: "Mehendi on the bride's hands" },
  { src: g3, alt: "Sangeet night dance floor" },
  { src: g4, alt: "Royal wedding mandap" },
  { src: g5, alt: "Exchanging jaimala" },
  { src: g6, alt: "Bridal gold jewelry" },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative py-20 sm:py-28 px-4 bg-ivory-warm">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <p className="font-script text-3xl sm:text-4xl text-gold-gradient">Moments</p>
          <h2 className="font-display text-3xl sm:text-5xl text-maroon mt-2">Photo Gallery</h2>
          <Divider />
        </div>

        <div className="mt-10 columns-2 sm:columns-3 gap-4 [&>*]:mb-4">
          {images.map((img, i) => (
            <motion.button
              key={img.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              onClick={() => setOpen(i)}
              className="block w-full overflow-hidden rounded-2xl gold-border break-inside-avoid group shadow-[var(--shadow-royal)]"
              aria-label={`Open ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-maroon-deep/90 backdrop-blur-md p-4 flex items-center justify-center"
            onClick={() => setOpen(null)}
          >
            <motion.img
              key={open}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={images[open].src}
              alt={images[open].alt}
              className="max-h-[88vh] max-w-[92vw] rounded-2xl ring-2 ring-gold/60 shadow-[var(--shadow-royal)]"
            />
            <button
              aria-label="Close"
              onClick={(e) => { e.stopPropagation(); setOpen(null); }}
              className="absolute top-6 right-6 h-11 w-11 rounded-full bg-ivory text-maroon font-display text-xl flex items-center justify-center shadow-[var(--glow-gold)]"
            >
              ✕
            </button>
            <button
              aria-label="Previous"
              onClick={(e) => { e.stopPropagation(); setOpen((o) => (o! - 1 + images.length) % images.length); }}
              className="absolute left-4 sm:left-10 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full glass-dark text-ivory text-xl"
            >
              ‹
            </button>
            <button
              aria-label="Next"
              onClick={(e) => { e.stopPropagation(); setOpen((o) => (o! + 1) % images.length); }}
              className="absolute right-4 sm:right-10 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full glass-dark text-ivory text-xl"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
