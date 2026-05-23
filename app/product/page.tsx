import Image from "next/image";
import { MagneticButton } from "@/components/MagneticButton";
import { ProductGallery } from "@/components/ProductGallery";
import { SectionReveal } from "@/components/SectionReveal";
import { SpecsGrid } from "@/components/SpecsGrid";
import { images } from "@/lib/images";

const features = [
  {
    title: "Monochrome by intent",
    copy: "A calm e-ink style display built for reading, routing, and simple decisions.",
  },
  {
    title: "Silence at hardware level",
    copy: "A physical side switch makes quiet mode visible, tactile, and immediate.",
  },
  {
    title: "No marketplace",
    copy: "No app store means no drift from tool to temptation.",
  },
  {
    title: "Private by design",
    copy: "No ads, no social feeds, no attention profile built around your pauses.",
  },
  {
    title: "Essential connectivity",
    copy: "5G, Wi-Fi, Bluetooth, USB-C, and hotspot when your laptop needs a line out.",
  },
  {
    title: "Designed to disappear",
    copy: "Slim, matte, quiet in the hand, and deliberate in the pocket.",
  },
];

const specs = [
  { label: "Display", value: "Monochrome e-ink style display" },
  { label: "Body", value: "Matte graphite aluminum-polymer shell" },
  { label: "Connectivity", value: "5G, Wi-Fi, Bluetooth" },
  { label: "Charging", value: "USB-C" },
  { label: "Battery", value: "72-hour standby" },
  {
    label: "Tools",
    value:
      "Phone, Messages, Directions, Notes, Music, Calendar, Alarm, Timer, Hotspot",
  },
  { label: "Privacy", value: "No ads, no tracking, no social feeds" },
  { label: "Color", value: "Matte Graphite" },
];

export default function ProductPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-bone pt-32">
        <div className="container-premium grid min-h-[76svh] items-center gap-12 pb-16 md:pb-24 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <SectionReveal>
            <p className="tech-label text-ink/50">MUTE Phone</p>
            <h1 className="heading-display mt-4 max-w-3xl text-4xl text-ink sm:text-5xl md:text-7xl">
              A premium phone for essential contact.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/60">
              Calls, messages, directions, notes, music, calendar, alarm, timer,
              and hotspot. Nothing built to keep you there.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <p className="tech-number text-4xl font-medium text-ink">$399</p>
              <p className="rounded-full border border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-ink/60">
                Color: Matte Graphite
              </p>
            </div>
            <div className="mt-9">
              <MagneticButton href="/reserve">Reserve MUTE</MagneticButton>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div className="mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-lg border border-line bg-fog p-3 shadow-soft md:p-5">
              <div className="relative h-full w-full">
                <Image
                  src={images.package}
                  alt="MUTE phone packaging"
                  fill
                  priority
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-contain"
                />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section className="bg-fog py-20 md:py-32">
        <div className="container-premium grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <SectionReveal>
            <ProductGallery />
          </SectionReveal>
          <SectionReveal delay={0.08}>
            <p className="tech-label text-ink/50">Gallery</p>
            <h2 className="heading-display mt-4 text-4xl text-ink md:text-6xl">
              Minimal hardware. Maximum restraint.
            </h2>
            <p className="mt-6 text-base leading-8 text-ink/60">
              A slim matte-black slab, a large monochrome display, a tiny front
              sensor, a quiet earpiece slit, and a perforated speaker band. No
              keypad. No visual noise.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="bg-bone py-20 md:py-32">
        <div className="container-premium">
          <SectionReveal className="max-w-3xl">
            <p className="tech-label text-ink/50">Features</p>
            <h2 className="heading-display mt-4 text-4xl text-ink md:text-6xl">
              Designed around refusal.
            </h2>
          </SectionReveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <SectionReveal key={feature.title}>
                <div className="h-full rounded-lg border border-line bg-fog p-6">
                  <h3 className="heading-card text-2xl text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-ink/60">
                    {feature.copy}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-fog py-20 md:py-32">
        <div className="container-premium">
          <SectionReveal className="max-w-3xl">
            <p className="tech-label text-ink/50">Specs</p>
            <h2 className="heading-display mt-4 text-4xl text-ink md:text-6xl">
              The essentials, specified.
            </h2>
          </SectionReveal>
          <SectionReveal className="mt-12">
            <SpecsGrid specs={specs} />
          </SectionReveal>
          <SectionReveal className="mt-12 text-center">
            <MagneticButton href="/reserve">Reserve MUTE</MagneticButton>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
