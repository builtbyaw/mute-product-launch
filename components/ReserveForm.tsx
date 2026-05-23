"use client";

import { useState } from "react";

const uses = [
  "Reduce screen time",
  "Weekend phone",
  "Work-life separation",
  "Replace smartphone",
  "Gift",
];

export function ReserveForm() {
  const [submitted, setSubmitted] = useState(false);
  const [intendedUse, setIntendedUse] = useState(uses[0]);

  if (submitted) {
    return (
      <div className="rounded-lg border border-line bg-bone p-8 shadow-soft md:p-10">
        <p className="tech-label text-ink/50">Reservation received</p>
        <h2 className="heading-display mt-4 text-4xl text-ink md:text-5xl">
          You&apos;re on the quiet list.
        </h2>
        <p className="mt-5 max-w-md text-base leading-8 text-ink/60">
          We&apos;ll send a calm note when MUTE reservation windows open.
        </p>
      </div>
    );
  }

  return (
    <form
      className="rounded-lg border border-line bg-bone p-6 shadow-soft md:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-5">
        <div>
          <label htmlFor="name" className="font-mono text-xs uppercase tracking-[0.08em] text-ink/60">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            className="mt-2 min-h-12 w-full rounded-md border border-line bg-fog px-4 text-ink outline-none transition-colors focus:border-ink"
          />
        </div>
        <div>
          <label htmlFor="email" className="font-mono text-xs uppercase tracking-[0.08em] text-ink/60">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-2 min-h-12 w-full rounded-md border border-line bg-fog px-4 text-ink outline-none transition-colors focus:border-ink"
          />
        </div>

        <fieldset>
          <legend className="font-mono text-xs uppercase tracking-[0.08em] text-ink/60">Intended use</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {uses.map((use) => (
              <label
                key={use}
                className={`flex min-h-12 cursor-pointer items-center rounded-md border px-4 text-sm transition-colors ${
                  intendedUse === use
                    ? "border-ink bg-ink text-bone"
                    : "border-line bg-fog text-ink/70 hover:border-ink"
                }`}
              >
                <input
                  type="radio"
                  name="intendedUse"
                  value={use}
                  checked={intendedUse === use}
                  onChange={() => setIntendedUse(use)}
                  className="sr-only"
                />
                {use}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="color" className="font-mono text-xs uppercase tracking-[0.08em] text-ink/60">
            Color preference
          </label>
          <select
            id="color"
            name="color"
            defaultValue="Matte Graphite"
            className="mt-2 min-h-12 w-full rounded-md border border-line bg-fog px-4 text-ink outline-none transition-colors focus:border-ink"
          >
            <option>Matte Graphite</option>
          </select>
        </div>

        <button
          type="submit"
          className="mt-2 min-h-12 rounded-full bg-ink px-6 text-sm font-medium tracking-[-0.01em] text-bone transition-colors duration-300 hover:bg-charcoal"
        >
          Join Waitlist
        </button>
      </div>
    </form>
  );
}
