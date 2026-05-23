"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/product", label: "Product" },
  { href: "/mute-os", label: "MUTE OS" },
  { href: "/reserve", label: "Reserve" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open || pathname !== "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-premium ${
        solid
          ? "border-b border-line bg-bone/95 text-ink backdrop-blur-xl"
          : "bg-transparent text-ink"
      }`}
    >
      <nav className="container-premium flex h-20 items-center justify-between">
        <Link
          href="/"
          className="text-xl font-semibold leading-none tracking-[-0.04em]"
          aria-label="MUTE home"
        >
          MUTE
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b pb-1 text-sm font-medium tracking-[-0.01em] transition-colors duration-300 ${
                  active
                    ? "border-ink text-ink"
                    : "border-transparent text-ink/60 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <Link
          href="/reserve"
          className="hidden rounded-full border border-ink px-5 py-2 text-sm font-medium tracking-[-0.01em] transition-colors duration-300 hover:bg-ink hover:text-bone md:inline-flex"
        >
          Reserve
        </Link>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bone/70 text-ink backdrop-blur md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={`md:hidden ${
          open ? "block border-t border-line bg-bone" : "hidden"
        }`}
      >
        <div className="container-premium grid gap-1 py-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-between border-b border-line text-lg"
            >
              {link.label}
              <span aria-hidden="true">+</span>
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
