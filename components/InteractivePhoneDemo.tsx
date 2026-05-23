"use client";

import {
  CalendarDays,
  Clock3,
  Map,
  MessageSquare,
  Music2,
  NotebookPen,
  Phone,
  Settings,
} from "lucide-react";
import { useState } from "react";
import { PhoneMockup, type ToolKey } from "@/components/PhoneMockup";
import { SectionReveal } from "@/components/SectionReveal";
import { ToolCard } from "@/components/ToolCard";

const tools: { key: ToolKey; label: string; icon: typeof Phone }[] = [
  { key: "phone", label: "Phone", icon: Phone },
  { key: "messages", label: "Messages", icon: MessageSquare },
  { key: "directions", label: "Directions", icon: Map },
  { key: "notes", label: "Notes", icon: NotebookPen },
  { key: "music", label: "Music", icon: Music2 },
  { key: "calendar", label: "Calendar", icon: CalendarDays },
  { key: "timer", label: "Timer", icon: Clock3 },
  { key: "settings", label: "Settings", icon: Settings },
];

type InteractivePhoneDemoProps = {
  eyebrow?: string;
  title?: string;
  copy?: string;
  compact?: boolean;
};

export function InteractivePhoneDemo({
  eyebrow = "MUTE OS",
  title = "A calmer phone, one tool at a time.",
  copy = "Tap a tool. The interface stays quiet, legible, and intentionally finite.",
  compact = false,
}: InteractivePhoneDemoProps) {
  const [activeTool, setActiveTool] = useState<ToolKey>("notes");

  return (
    <section
      className={`bg-fog ${compact ? "py-16 md:py-24" : "py-20 md:py-32"}`}
    >
      <div className="container-premium grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <SectionReveal>
          <p className="tech-label text-ink/50">{eyebrow}</p>
          <h2 className="heading-display mt-4 max-w-lg text-4xl text-ink md:text-6xl">
            {title}
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-ink/60">
            {copy}
          </p>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            {tools.map((tool) => (
              <ToolCard
                key={tool.key}
                label={tool.label}
                icon={tool.icon}
                active={activeTool === tool.key}
                onClick={() => setActiveTool(tool.key)}
              />
            ))}
          </div>
        </SectionReveal>

        <SectionReveal delay={0.12}>
          <div className="relative mx-auto max-w-[430px] py-4">
            <div className="absolute inset-x-10 bottom-0 h-20 rounded-full bg-ink/20 blur-3xl" />
            <PhoneMockup
              activeTool={activeTool}
              className="max-w-[292px] sm:max-w-[314px] lg:max-w-[300px]"
            />
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
