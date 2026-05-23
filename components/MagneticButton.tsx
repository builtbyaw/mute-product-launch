"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

type MagneticButtonProps = {
  children: React.ReactNode;
  href: string;
  variant?: "dark" | "light" | "ghost";
  className?: string;
};

const variants = {
  dark:
    "bg-ink text-bone border-ink hover:bg-charcoal hover:border-charcoal",
  light:
    "bg-bone text-ink border-bone hover:bg-fog hover:border-fog",
  ghost:
    "bg-transparent text-ink border-line hover:border-ink hover:bg-ink/5",
};

export function MagneticButton({
  children,
  href,
  variant = "dark",
  className = "",
}: MagneticButtonProps) {
  return (
    <motion.div
      className={`inline-flex ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.99 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={href}
        className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border px-6 text-sm font-medium tracking-[-0.01em] transition-colors duration-300 ease-premium ${variants[variant]}`}
      >
        <span>{children}</span>
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 ease-premium group-hover:translate-x-0.5"
        />
      </Link>
    </motion.div>
  );
}
