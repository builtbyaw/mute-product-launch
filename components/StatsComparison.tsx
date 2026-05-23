"use client";

import { AnimatedCounter } from "@/components/AnimatedCounter";
import { SectionReveal } from "@/components/SectionReveal";

const smartphoneStats = [
  {
    label: "pickups",
    value: 147,
    formatter: (value: number) => `${Math.round(value)}`,
  },
  {
    label: "screen time",
    value: 402,
    formatter: (value: number) => {
      const minutes = Math.round(value);
      return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
    },
  },
  {
    label: "notifications",
    value: 89,
    formatter: (value: number) => `${Math.round(value)}`,
  },
  {
    label: "app switches",
    value: 32,
    formatter: (value: number) => `${Math.round(value)}`,
  },
];

const muteStats = [
  {
    label: "pickups",
    value: 18,
    formatter: (value: number) => `${Math.round(value)}`,
  },
  {
    label: "screen time",
    value: 41,
    formatter: (value: number) => `${Math.round(value)}m`,
  },
  {
    label: "notifications",
    value: 7,
    formatter: (value: number) => `${Math.round(value)}`,
  },
  { label: "feeds", value: 0, formatter: () => "0" },
];

export function StatsComparison() {
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-2">
      <StatsPanel title="Smartphone Day" stats={smartphoneStats} />
      <StatsPanel title="MUTE Day" stats={muteStats} quiet />
    </div>
  );
}

function StatsPanel({
  title,
  stats,
  quiet,
}: {
  title: string;
  stats: { label: string; value: number; formatter: (value: number) => string }[];
  quiet?: boolean;
}) {
  return (
    <SectionReveal>
      <div
        className={`rounded-lg border p-6 md:p-8 ${
          quiet ? "border-ink bg-ink text-bone" : "border-line bg-fog"
        }`}
      >
        <h3 className="heading-card text-3xl">{title}</h3>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-md border p-5 ${
                quiet ? "border-bone/10 bg-bone/10" : "border-line bg-bone/60"
              }`}
            >
              <p className="tech-number text-4xl font-medium leading-none">
                <AnimatedCounter
                  value={stat.value}
                  formatter={stat.formatter}
                />
              </p>
              <p
                className={`mt-3 font-mono text-xs uppercase tracking-[0.08em] ${
                  quiet ? "text-bone/60" : "text-ink/50"
                }`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
