import Image from "next/image";
import { DeleteList } from "@/components/DeleteList";
import { FloatingImage } from "@/components/FloatingImage";
import { InteractivePhoneDemo } from "@/components/InteractivePhoneDemo";
import { MagneticButton } from "@/components/MagneticButton";
import { ManifestoStrip } from "@/components/ManifestoStrip";
import { ProductFeatureCards } from "@/components/ProductFeatureCards";
import { SectionReveal } from "@/components/SectionReveal";
import { StatsComparison } from "@/components/StatsComparison";
import { images } from "@/lib/images";

const removed = [
  "Infinite feeds",
  "Algorithmic video",
  "Push ads",
  "App-store overload",
  "Browser rabbit holes",
  "Attention mining",
  "Notification anxiety",
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-bone pt-28">
        <div className="pointer-events-none absolute inset-0 z-0 hidden md:block">
          <Image
            src={images.banner}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-right contrast-110 saturate-95 [mask-image:linear-gradient(to_right,transparent_0%,black_18%,black_100%)]"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(180deg, rgba(248, 244, 235, 0.08) 0%, rgba(248, 244, 235, 0.14) 55%, rgba(248, 244, 235, 0.12) 100%), radial-gradient(circle at 74% 58%, rgba(255, 252, 245, 0.16), transparent 48%), linear-gradient(90deg, rgba(248, 244, 235, 0.06) 0%, rgba(248, 244, 235, 0.28) 46%, rgba(248, 244, 235, 0.1) 100%)",
          }}
        />

        <div className="container-premium relative z-10 grid min-h-[calc(90svh-7rem)] items-center gap-8 py-10 md:py-16 lg:grid-cols-[0.48fr_0.52fr] lg:gap-16">
          <SectionReveal className="max-w-[34rem]">
            <p className="tech-label text-ink/50">MUTE</p>
            <h1 className="heading-hero mt-5 text-4xl text-ink sm:text-5xl md:text-6xl xl:text-7xl">
              Your phone should not be the loudest thing in your life.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-ink/70 md:text-lg md:leading-9">
              MUTE is a minimalist phone for calls, messages, directions, notes,
              music, and the parts of your day worth being present for.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <MagneticButton href="/reserve">Reserve MUTE</MagneticButton>
              <MagneticButton href="/mute-os" variant="ghost">
                Explore MUTE OS
              </MagneticButton>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.08} className="md:hidden">
            <div className="relative left-1/2 mt-2 aspect-[16/9] w-[118vw] max-w-none -translate-x-1/2">
              <Image
                src={images.banner}
                alt="MUTE minimalist phone product"
                fill
                priority
                sizes="100vw"
                className="object-contain object-center contrast-110 saturate-95"
              />
            </div>
          </SectionReveal>
        </div>
      </section>

      <ManifestoStrip />

      <section className="bg-bone py-20 md:py-32">
        <div className="container-premium grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionReveal>
            <div className="relative mx-auto aspect-[4/5] max-w-[520px] overflow-hidden rounded-lg border border-line bg-fog p-4 shadow-soft md:p-6">
              <FloatingImage
                src={images.package}
                alt="Angled MUTE phone product image"
                className="relative h-full w-full"
                imageClassName="object-contain"
                sizes="(min-width: 1024px) 560px, 100vw"
              />
            </div>
          </SectionReveal>

          <SectionReveal delay={0.08}>
            <p className="tech-label text-ink/50">Product</p>
            <h2 className="heading-display mt-4 text-4xl text-ink md:text-6xl">
              Built like a tool. Not a trap.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-ink/60">
              MUTE keeps the essentials close and everything engineered for
              compulsion out of reach.
            </p>
            <ProductFeatureCards />
          </SectionReveal>
        </div>
      </section>

      <InteractivePhoneDemo />

      <section className="bg-bone py-20 md:py-32">
        <div className="container-premium">
          <SectionReveal className="max-w-3xl">
            <p className="tech-label text-ink/50">Removed</p>
            <h2 className="heading-display mt-4 text-4xl text-ink md:text-6xl">
              Attention is not a subscription.
            </h2>
          </SectionReveal>
          <SectionReveal className="mt-10">
            <DeleteList items={removed} />
          </SectionReveal>
        </div>
      </section>

      <section className="bg-fog py-20 md:py-32">
        <div className="container-premium grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <SectionReveal>
            <div className="relative aspect-[1.35] overflow-hidden rounded-lg border border-line bg-concrete shadow-soft">
              <Image
                src={images.inHand}
                alt="MUTE phone held in hand"
                fill
                sizes="(min-width: 1024px) 620px, 100vw"
                className="object-cover object-[center_36%]"
              />
            </div>
          </SectionReveal>
          <SectionReveal delay={0.08}>
            <p className="tech-label text-ink/50">Presence</p>
            <h2 className="heading-display mt-4 text-4xl text-ink md:text-6xl">
              Made for the moments you forgot were yours.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-ink/60">
              Walk without checking. Eat without scrolling. Wait without
              reaching. MUTE brings the phone back to its original job: being
              useful, then disappearing.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="bg-bone py-20 md:py-32">
        <div className="container-premium">
          <SectionReveal className="max-w-2xl">
            <p className="tech-label text-ink/50">A quieter day</p>
            <h2 className="heading-display mt-4 text-4xl text-ink md:text-6xl">
              Less phone. More life.
            </h2>
          </SectionReveal>

          <StatsComparison />
        </div>
      </section>

      <section className="relative min-h-[72svh] overflow-hidden bg-ink py-24 text-bone md:py-32">
        <Image
          src={images.black}
          alt="Dark cinematic MUTE campaign image"
          fill
          sizes="100vw"
          className="translate-x-[8%] scale-110 object-cover object-center md:translate-x-[15%]"
        />
        <div className="absolute inset-0 bg-ink/20" />
        <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-ink via-ink/90 to-transparent md:w-[74%]" />
        <div className="container-premium relative z-10 flex min-h-[52svh] items-center">
          <SectionReveal className="max-w-xl">
            <p className="tech-label text-bone/55">
              Campaign / 03
            </p>
            <h2 className="heading-display mt-4 text-5xl text-bone md:text-7xl">
              Silence, engineered.
            </h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-bone/75 md:text-lg md:leading-9">
              MUTE is built around absence: no feed, no marketplace, no endless
              next thing. Just the tools you meant to use — and a phone that
              knows when to stop.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="bg-bone py-20 md:py-32">
        <div className="container-premium text-center">
          <SectionReveal>
            <h2 className="heading-display mx-auto max-w-3xl text-5xl text-ink md:text-7xl">
              Come back to your life.
            </h2>
            <div className="mt-9">
              <MagneticButton href="/reserve">Reserve MUTE</MagneticButton>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
