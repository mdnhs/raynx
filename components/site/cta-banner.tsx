import Image from "next/image"

import { Reveal } from "@/components/site/reveal-block"
import { CtaButton } from "@/components/site/cta-button"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"
import { Spotlight } from "@/components/site/spotlight"

const PROMISES = ["Reply within 24h", "Fixed-price quotes", "NDA on request"]

// Figma "CTA Banner", node 300:793.
export function CtaBanner() {
  return (
    <section
      aria-labelledby="cta-title"
      className="group relative isolate flex flex-col items-center gap-10 overflow-hidden bg-raynx-black px-5 py-16 text-center text-white lg:py-[120px]"
    >
      <Spotlight tone="brand" />
      <div className="flex flex-col items-center gap-5">
        <SectionBadge className="text-raynx-black">Let’s talk</SectionBadge>
        <RevealHeading
          id="cta-title"
          className="font-display text-[length:clamp(2.25rem,5vw,4.5rem)] leading-[1.08] font-medium tracking-[-0.03em]"
        >
          <RevealWords text="Have an idea in mind?" className="block" />
          <RevealWords
            text="Let’s build it together."
            gradient
            className="block"
          />
        </RevealHeading>
        <Reveal
          as="p"
          delay={0.2}
          className="max-w-[620px] text-lg leading-[1.5] text-raynx-faint"
        >
          Tell us about your product and we’ll reply within 24 hours with next
          steps, a rough timeline and a budget range.
        </Reveal>
      </div>
      <Reveal delay={0.3} className="flex flex-wrap justify-center gap-3">
        <CtaButton href="/contact">Start a project</CtaButton>
        <CtaButton href="/contact" variant="secondary">
          Book a call
        </CtaButton>
      </Reveal>
      <Reveal
        as="ul"
        stagger
        y={16}
        className="flex flex-wrap justify-center gap-x-7 gap-y-3"
      >
        {PROMISES.map((promise) => (
          <li
            key={promise}
            className="flex items-center gap-2.5 text-sm font-medium text-raynx-faint"
          >
            <span className="flex size-[18px] items-center justify-center bg-raynx-blue">
              <Image src="/about/tick.svg" alt="" width={12} height={12} />
            </span>
            {promise}
          </li>
        ))}
      </Reveal>
    </section>
  )
}
