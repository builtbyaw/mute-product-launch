"use client";

import { AnimatePresence, motion } from "framer-motion";

export type ToolKey =
  | "phone"
  | "messages"
  | "directions"
  | "notes"
  | "music"
  | "calendar"
  | "timer"
  | "settings";

type PhoneMockupProps = {
  activeTool: ToolKey;
  className?: string;
};

const speakerHoles = Array.from({ length: 36 }, (_, index) => index);

function ScreenContent({ activeTool }: { activeTool: ToolKey }) {
  if (activeTool === "phone") {
    return (
      <div className="space-y-7 text-left">
        <ScreenTitle title="Phone" detail="Recent" />
        <ScreenList
          items={[
            ["Mara", "Today, 9:42"],
            ["Home", "Yesterday"],
            ["Studio", "Monday"],
          ]}
        />
      </div>
    );
  }

  if (activeTool === "messages") {
    return (
      <div className="space-y-7 text-left">
        <ScreenTitle title="Messages" detail="3 threads" />
        <ScreenList
          items={[
            ["Alex", "Dinner at 7."],
            ["June", "See you soon."],
            ["Sam", "Sent the address."],
          ]}
        />
      </div>
    );
  }

  if (activeTool === "directions") {
    return (
      <div className="flex h-full flex-col justify-between">
        <ScreenTitle title="Directions" detail="Walking" />
        <div className="mx-auto my-4 h-28 w-44">
          <svg viewBox="0 0 180 120" className="h-full w-full">
            <path
              d="M26 88 H74 V36 H142"
              fill="none"
              stroke="#F8F4EB"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="26" cy="88" r="6" fill="#F8F4EB" />
            <circle cx="142" cy="36" r="6" fill="#F8F4EB" />
          </svg>
        </div>
        <p className="text-center text-[15px] leading-6 text-bone">
          Turn right in 400 ft
        </p>
      </div>
    );
  }

  if (activeTool === "notes") {
    return (
      <div className="space-y-7 text-left">
        <ScreenTitle title="Notes" detail="Draft" />
        <p className="text-[17px] leading-8 text-bone">
          Buy tea. Call mom. Leave the phone in the drawer after dinner.
        </p>
      </div>
    );
  }

  if (activeTool === "music") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
        <ScreenTitle title="Music" detail="Now playing" />
        <div>
          <p className="heading-card text-4xl text-bone">
            Evening Air
          </p>
          <p className="mt-3 text-sm text-bone/50">Auden Lane</p>
        </div>
        <p className="text-sm text-bone">back&nbsp;&nbsp; pause &nbsp;&nbsp;next</p>
      </div>
    );
  }

  if (activeTool === "calendar") {
    return (
      <div className="space-y-7 text-left">
        <ScreenTitle title="Calendar" detail="Today" />
        <ScreenList
          items={[
            ["09:00", "Walk"],
            ["11:30", "Call Alex"],
            ["20:00", "Dinner"],
          ]}
        />
      </div>
    );
  }

  if (activeTool === "timer") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
        <ScreenTitle title="Timer" detail="Focus" />
        <p className="tech-number text-6xl font-medium leading-none text-bone">25:00</p>
        <p className="text-sm text-bone/50">start&nbsp;&nbsp; reset</p>
      </div>
    );
  }

  return (
    <div className="space-y-7 text-left">
      <ScreenTitle title="Settings" detail="Quiet" />
      <ScreenList
        items={[
          ["Silence switch", "On"],
          ["Hotspot", "Off"],
          ["Tools", "8 enabled"],
          ["Privacy", "Local first"],
        ]}
      />
    </div>
  );
}

function ScreenTitle({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="text-center">
      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-bone/50">{detail}</p>
      <h3 className="mt-2 text-[22px] font-semibold text-bone">{title}</h3>
    </div>
  );
}

function ScreenList({ items }: { items: [string, string][] }) {
  return (
    <div className="divide-y divide-bone/10">
      {items.map(([label, value]) => (
        <div key={`${label}-${value}`} className="flex gap-4 py-4 text-[15px]">
          <span className="w-20 shrink-0 text-bone">{label}</span>
          <span className="min-w-0 text-bone/60">{value}</span>
        </div>
      ))}
    </div>
  );
}

export function PhoneMockup({ activeTool, className = "" }: PhoneMockupProps) {
  return (
    <div
      className={`relative mx-auto aspect-[0.49] w-full max-w-[340px] min-w-[250px] ${className}`}
    >
      <div className="absolute left-[-7px] top-[17%] h-20 w-2 rounded-l-md bg-charcoal shadow-sm" />
      <div className="absolute inset-0 rounded-[2.1rem] bg-gradient-to-br from-[#090908] via-graphite to-[#302f2a] p-[5.5%] shadow-product">
        <div className="absolute left-1/2 top-[6.4%] h-1.5 w-[26%] -translate-x-1/2 rounded-full bg-black/80" />
        <div className="absolute right-[16%] top-[5.8%] h-3 w-3 rounded-full bg-black/80 ring-1 ring-white/10" />

        <div
          className="absolute left-[10.8%] top-[13.2%] h-[63.6%] w-[78.4%] overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0b] p-5 shadow-[inset_0_0_28px_rgba(255,255,255,0.035),inset_0_0_70px_rgba(0,0,0,0.55)] sm:p-7"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 8%, rgba(255, 255, 255, 0.08), transparent 38%), linear-gradient(rgba(248, 244, 235, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(248, 244, 235, 0.035) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 18px 18px, 18px 18px",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTool}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <ScreenContent activeTool={activeTool} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute bottom-[8.2%] left-1/2 grid w-[62%] -translate-x-1/2 grid-cols-12 gap-x-2 gap-y-2">
          {speakerHoles.map((hole) => (
            <span
              key={hole}
              className="h-1.5 w-1.5 rounded-full bg-black/80"
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
