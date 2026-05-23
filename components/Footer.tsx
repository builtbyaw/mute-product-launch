"use client";

import Link from "next/link";
import { useState } from "react";

export function Footer() {
  const [joined, setJoined] = useState(false);

  return (
    <footer className="bg-ink text-bone">
      <div className="container-premium grid gap-12 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-20">
        <div>
          <Link href="/" className="text-2xl font-semibold tracking-[-0.04em]">
            MUTE
          </Link>
          <p className="heading-display mt-6 max-w-xl text-3xl text-bone md:text-5xl">
            Designed for the life outside your screen.
          </p>
        </div>

        <div className="md:pt-1">
          <p className="tech-label text-bone/60">Quiet updates only</p>
          <p className="mt-3 max-w-md text-base leading-7 text-bone/75">
            Product notes, launch timing, and reservation windows. No streaks.
            No growth hacks. No noise.
          </p>

          <form
            className="mt-7 flex flex-col gap-3 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              setJoined(true);
            }}
          >
            <label className="sr-only" htmlFor="footer-email">
              Email
            </label>
            <input
              id="footer-email"
              type="email"
              required
              placeholder="Email address"
              className="min-h-12 flex-1 rounded-full border border-bone/20 bg-bone/10 px-5 text-sm text-bone outline-none transition-colors placeholder:text-bone/40 focus:border-bone/50"
            />
            <button
              type="submit"
              className="min-h-12 rounded-full border border-bone px-6 text-sm font-medium tracking-[-0.01em] transition-colors duration-300 hover:bg-bone hover:text-ink"
            >
              Join
            </button>
          </form>
          {joined ? (
            <p className="mt-4 text-sm text-bone/60">
              You are on the quiet list.
            </p>
          ) : null}
        </div>
      </div>

      <div className="border-t border-bone/10">
        <div className="container-premium flex flex-col gap-4 py-6 text-sm text-bone/50 md:flex-row md:items-center md:justify-between">
          <p>Fictional product concept for MUTE.</p>
          <div className="flex gap-5">
            <Link href="/product" className="hover:text-bone">
              Product
            </Link>
            <Link href="/mute-os" className="hover:text-bone">
              MUTE OS
            </Link>
            <Link href="/reserve" className="hover:text-bone">
              Reserve
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
