"use client";

import { motion } from "framer-motion";

const phrases = [
  "No feeds.",
  "No ads.",
  "No browser spirals.",
  "No infinite scroll.",
  "No notification anxiety.",
  "No app-store overload.",
  "No algorithmic video.",
  "No attention mining.",
];

export function ManifestoStrip() {
  return (
    <section
      className="overflow-hidden bg-ink py-6 text-bone md:py-8 lg:py-9"
      aria-label="What MUTE removes"
    >
      <motion.div
        className="flex w-max will-change-transform"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 68,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        <PhraseGroup />
        <PhraseGroup ariaHidden />
      </motion.div>
    </section>
  );
}

function PhraseGroup({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center"
      style={{
        gap: "clamp(4rem, 8vw, 8rem)",
        paddingRight: "clamp(4rem, 8vw, 8rem)",
      }}
      aria-hidden={ariaHidden}
    >
      {phrases.map((phrase) => (
        <span
          key={phrase}
          className="heading-display whitespace-nowrap text-[clamp(1.4rem,6vw,1.75rem)] text-bone/80 md:text-[clamp(2rem,3vw,2.75rem)]"
        >
          {phrase}
        </span>
      ))}
    </div>
  );
}
