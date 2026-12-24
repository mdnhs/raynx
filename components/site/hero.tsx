import { Reveal } from "@/components/site/reveal-block"
import { ColorShade } from "@/components/site/color-shade"
import { CtaButton } from "@/components/site/cta-button"
import { GridBackdrop } from "@/components/site/grid-backdrop"
import { MarqueeRow } from "@/components/site/marquee"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"

const TOP_ROW = [
  { src: "/hero/tower.png", alt: "Landing page for Aerion" },
  { src: "/hero/architecture.png", alt: "Architecture studio website" },
  { src: "/hero/orders.png", alt: "Order management dashboard" },
  { src: "/hero/wallet.png", alt: "Crypto wallet mobile app" },
]

const BOTTOM_ROW = [
  { src: "/hero/agency.png", alt: "Dark agency website" },
  { src: "/hero/cycling.png", alt: "Cycling tracker mobile app" },
  { src: "/hero/crypto.png", alt: "Crypto trading tablet app" },
  { src: "/hero/supplements.png", alt: "Supplement store interface" },
]

// Figma "Hero / V2 — color shade", node 375:4408.
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex flex-col items-center gap-12 pt-14 pb-16 lg:gap-[72px] lg:pt-24 lg:pb-[120px]"
    >
      <GridBackdrop sparkle className="h-[660px] lg:-inset-x-5" />
      {/* Starts at the very top of the page, behind the navbar. */}
      <ColorShade className="absolute -inset-x-3 -top-[100px] lg:-inset-x-5 lg:-top-[124px]" />

      <div className="relative flex w-full flex-col items-center gap-8 px-5 text-center">
        <div className="flex flex-col items-center gap-4">
          <SectionBadge>Digital product studio</SectionBadge>
          <RevealHeading
            as="h1"
            by="word"
            id="hero-title"
            className="font-display text-[length:clamp(min(2.5rem,11vw),8.333vw,7.5rem)] leading-none font-medium tracking-[-0.04em]"
          >
            <RevealWords text="We design & build" className="block" />
            <RevealWords
              text="brands that move."
              gradient
              className="mx-auto block w-fit"
            />
          </RevealHeading>
          <Reveal
            as="p"
            delay={0.5}
            margin="0px"
            className="max-w-[832px] text-base leading-normal tracking-[-0.1px] text-raynx-gray lg:text-xl"
          >
            Raynx is a design-led digital agency. We help startups and growing
            brands launch faster with UI/UX design, development, SEO and growth
            marketing under one roof.
          </Reveal>
        </div>
        <Reveal
          delay={0.6}
          margin="0px"
          className="flex flex-wrap justify-center gap-3"
        >
          <CtaButton href="/contact">Start a project</CtaButton>
          <CtaButton href="/work" variant="secondary">
            See our work
          </CtaButton>
        </Reveal>
      </div>

      <Reveal
        delay={0.7}
        duration={1}
        margin="0px"
        className="relative flex flex-col gap-3 self-stretch overflow-clip lg:-mx-5 lg:gap-5"
      >
        {/* Full bleed. Offsets are where each track sits in the static design. */}
        <MarqueeRow tiles={TOP_ROW} className="-ml-[100px]" />
        <MarqueeRow tiles={BOTTOM_ROW} reverse className="-ml-[230px]" />
      </Reveal>
    </section>
  )
}
