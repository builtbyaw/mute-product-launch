"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const features = [
  {
    title: "Matte graphite body",
    detail: "A dense, low-glare shell designed to feel quiet in the hand.",
  },
  {
    title: "Monochrome display",
    detail: "A calm interface for reading, routing, timing, and simple decisions.",
  },
  {
    title: "Physical silence switch",
    detail: "A tactile boundary for quiet mode, visible before the screen wakes.",
  },
  {
    title: "72-hour standby",
    detail: "Built for days of light use without turning battery into a ritual.",
  },
  {
    title: "Private by design",
    detail: "No ads, no social feeds, and no attention profile built around you.",
  },
  {
    title: "Tools-only interface",
    detail: "Every surface has an endpoint. No timelines, no marketplace, no drift.",
  },
];

export function ProductFeatureCards() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = features[activeIndex];

  return (
    <div className="mt-9">
      <div className="grid gap-3 sm:grid-cols-2">
        {features.map((feature, index) => {
          const selected = index === activeIndex;

          return (
            <motion.button
              key={feature.title}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveIndex(index)}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className={`group flex min-h-[5.25rem] items-center justify-between rounded-lg border p-5 text-left font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-300 ease-premium ${
                selected
                  ? "border-ink bg-bone text-ink"
                  : "border-line bg-fog/70 text-ink/70 hover:border-ink/40 hover:bg-fog"
              }`}
            >
              <span>{feature.title}</span>
              <span
                aria-hidden="true"
                className={`ml-4 h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${
                  selected ? "bg-ink" : "bg-ink/20 group-hover:bg-ink/45"
                }`}
              />
            </motion.button>
          );
        })}
      </div>

      <motion.div
        key={active.title}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        aria-live="polite"
        className="mt-4 rounded-lg border border-line bg-fog/55 p-5"
      >
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-ink/45">
          {active.title}
        </p>
        <p className="mt-3 text-sm leading-7 tracking-[-0.01em] text-ink/65">
          {active.detail}
        </p>
      </motion.div>
    </div>
  );
}
