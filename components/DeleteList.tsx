"use client";

import { motion } from "framer-motion";

type DeleteListProps = {
  items: string[];
};

export function DeleteList({ items }: DeleteListProps) {
  const initial = typeof window === "undefined" ? false : { opacity: 0, y: 18 };

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <motion.div
          key={item}
          className="relative overflow-hidden rounded-lg border border-line bg-bone/40 px-5 py-5"
          initial={initial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: 0.55,
            delay: index * 0.055,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="relative z-10 text-lg text-ink/75">{item}</span>
          <motion.span
            aria-hidden="true"
            className="absolute left-4 top-1/2 h-px bg-ink"
            initial={{ width: 0 }}
            whileInView={{ width: "calc(100% - 32px)" }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.25 + index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 bg-bone"
            initial={{ x: "-100%" }}
            whileInView={{ x: "100%" }}
            viewport={{ once: true }}
            transition={{
              duration: 0.72,
              delay: 0.18 + index * 0.055,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
