import Image from "next/image";
import { ReserveForm } from "@/components/ReserveForm";
import { SectionReveal } from "@/components/SectionReveal";
import { images } from "@/lib/images";

export default function ReservePage() {
  return (
    <>
      <section className="bg-bone pt-32">
        <div className="container-premium grid min-h-[78svh] items-center gap-12 pb-16 md:pb-24 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          <SectionReveal>
            <p className="tech-label text-ink/50">Reserve</p>
            <h1 className="heading-display mt-4 max-w-3xl text-4xl text-ink sm:text-5xl md:text-7xl">
              Join the first quiet release.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/60">
              MUTE launches in Matte Graphite at $399. Reservation keeps your
              place in line and your inbox calm.
            </p>

            <div className="mt-9 grid gap-4 border-t border-line pt-6 text-sm text-ink/60 sm:grid-cols-3">
              <div>
                <p className="tech-number font-medium text-ink">$399</p>
                <p className="mt-1">Launch price</p>
              </div>
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink">Matte Graphite</p>
                <p className="mt-1">First color</p>
              </div>
              <div>
                <p className="tech-number font-medium text-ink">72 hours</p>
                <p className="mt-1">Standby</p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.08}>
            <ReserveForm />
          </SectionReveal>
        </div>
      </section>

      <section className="bg-fog py-16 md:py-24">
        <div className="container-premium grid items-center gap-10 lg:grid-cols-[1fr_0.8fr]">
          <SectionReveal>
            <div className="relative aspect-[1.5] overflow-hidden rounded-lg border border-line bg-concrete shadow-soft">
              <Image
                src={images.banner}
                alt="MUTE product campaign banner"
                fill
                sizes="(min-width: 1024px) 680px, 100vw"
                className="object-cover object-center"
              />
            </div>
          </SectionReveal>
          <SectionReveal delay={0.08}>
            <p className="tech-label text-ink/50">What happens next</p>
            <h2 className="heading-display mt-4 text-4xl text-ink md:text-5xl">
              One clear note when the window opens.
            </h2>
            <p className="mt-6 text-base leading-8 text-ink/60">
              No drip sequence. No urgency theater. Just the product details,
              shipping timing, and your chance to complete reservation.
            </p>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
