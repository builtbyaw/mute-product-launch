import { InteractivePhoneDemo } from "@/components/InteractivePhoneDemo";
import { MagneticButton } from "@/components/MagneticButton";
import { OsDashboard } from "@/components/OsDashboard";
import { SectionReveal } from "@/components/SectionReveal";

const principles = [
  {
    title: "Tools-only menu",
    copy: "Every item has a practical endpoint: call, send, route, note, play, schedule, time, connect.",
  },
  {
    title: "No browser",
    copy: "Search loops, tabs, and rabbit holes never enter the operating system.",
  },
  {
    title: "No social media",
    copy: "There is no social layer, feed surface, follower graph, or engagement counter.",
  },
  {
    title: "No app store",
    copy: "MUTE OS does not expand into a marketplace for more ways to be interrupted.",
  },
  {
    title: "No email or news feeds",
    copy: "The phone stays out of work triage and ambient headline checking.",
  },
  {
    title: "Optional tools",
    copy: "Calendar, music, directions, timer, alarm, and hotspot can be enabled or hidden.",
  },
];

export default function MuteOsPage() {
  return (
    <>
      <section className="bg-bone pt-32">
        <div className="container-premium grid min-h-[66svh] items-center gap-12 pb-16 md:pb-24 lg:grid-cols-[0.95fr_1.05fr]">
          <SectionReveal>
            <p className="tech-label text-ink/50">MUTE OS</p>
            <h1 className="heading-display mt-4 max-w-3xl text-4xl text-ink sm:text-5xl md:text-7xl">
              MUTE OS is a toolbox, not a timeline.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/60">
              The operating system is deliberately narrow. It gives you the
              tools that move a day forward and removes the surfaces that make a
              day disappear.
            </p>
            <div className="mt-9">
              <MagneticButton href="/reserve">Reserve MUTE</MagneticButton>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <OsDashboard />
          </SectionReveal>
        </div>
      </section>

      <section className="bg-fog py-20 md:py-32">
        <div className="container-premium">
          <SectionReveal className="max-w-3xl">
            <p className="tech-label text-ink/50">Operating principles</p>
            <h2 className="heading-display mt-4 text-4xl text-ink md:text-6xl">
              The loud parts are absent by design.
            </h2>
          </SectionReveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle) => (
              <SectionReveal key={principle.title}>
                <div className="h-full rounded-lg border border-line bg-bone p-6">
                  <h3 className="heading-card text-2xl text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-ink/60">
                    {principle.copy}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <InteractivePhoneDemo
        compact
        eyebrow="Live demo"
        title="Finite tools. No timeline hiding behind them."
        copy="The screen changes with purpose, then stops. No panels stack endlessly. No recommendations appear."
      />
    </>
  );
}
