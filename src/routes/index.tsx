import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";

import { Welcome } from "@/components/wedding/Welcome";
import { Couple } from "@/components/wedding/Couple";
import { SaveTheDate } from "@/components/wedding/SaveTheDate";
import { Countdown } from "@/components/wedding/Countdown";
import { Story } from "@/components/wedding/Story";
import { Events } from "@/components/wedding/Events";
import { Gallery } from "@/components/wedding/Gallery";
import { Venue } from "@/components/wedding/Venue";
import { RSVP } from "@/components/wedding/RSVP";
import { MusicButton } from "@/components/wedding/MusicButton";
import { WhatsAppButton } from "@/components/wedding/WhatsAppButton";
import { Footer } from "@/components/wedding/Footer";
import { Petals } from "@/components/wedding/Petals";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aanya & Arjun · A Royal Wedding · 14 Feb 2027" },
      {
        name: "description",
        content:
          "Aanya Sharma weds Arjun Singh on 14 February 2027 at The Leela Palace, Udaipur. Mehendi, Haldi, Sangeet, Ceremony & Reception. Kindly RSVP.",
      },
      { property: "og:title", content: "Aanya & Arjun · 14 Feb 2027" },
      { property: "og:description", content: "Join us as we celebrate our union — Udaipur, February 2027." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [opened, setOpened] = useState(false);

  // Lock scroll while welcome cover is up
  useEffect(() => {
    document.body.style.overflow = opened ? "auto" : "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [opened]);

  return (
    <main className="relative min-h-screen bg-ivory text-maroon-deep">
      {/* Cover screen */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            key="cover"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-50"
          >
            <Petals count={20} zIndex={6} />
            <Welcome onOpen={() => setOpened(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main invitation content */}
      <AnimatePresence>
        {opened && (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            {/* Gentle continuous petals across the page */}
            <Petals count={10} zIndex={1} />

            <Couple />
            <SaveTheDate />
            <Countdown />
            <Story />
            <Events />
            <Gallery />
            <Venue />
            <RSVP />
            <Footer />

            <MusicButton autoplayOn={opened} />
            <WhatsAppButton />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
