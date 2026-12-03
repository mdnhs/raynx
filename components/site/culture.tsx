import Image from "next/image"

import { Reveal } from "@/components/site/reveal-block"
import { CtaButton } from "@/components/site/cta-button"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"
import { cn } from "@/lib/utils"

const PHOTOS = [220, 340, 260, 340, 260, 340, 220].map((width, i) => ({
  src: `/team/${i + 1}.jpg`,
  width,
}))

// The animation shifts by one of the three in-flow copies. A fourth hangs off
// the end, outside the track's width, so very wide screens never see a gap.
// The strip starts with the second copy centred, as drawn: one copy is 2092px
// including its last gap.
const COPIES = [0, 1, 2, 3]

// Figma "Culture", node 224:1080.
export function Culture() {
  return (
    <section
      aria-labelledby="culture-title"
      className="flex flex-col items-center gap-10 overflow-clip bg-white py-16 lg:gap-16 lg:py-[120px]"
    >
      <div className="flex flex-col items-center gap-4 px-5 text-center">
        <SectionBadge>Our team</SectionBadge>
        <RevealHeading
          id="culture-title"
          className="font-display text-[length:clamp(2rem,3.9vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] xl:leading-[60px]"
        >
          <RevealWords text="The people behind" className="block" />
          <RevealWords
            text="every launch."
            gradient
            className="mx-auto block w-fit"
          />
        </RevealHeading>
      </div>

      <div className="w-full overflow-clip">
        <div className="ml-[calc(50%-3130px)] w-max">
          <div className="relative flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
            {COPIES.map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy !== 1 || undefined}
                className={cn(
                  "flex gap-4 pr-4",
                  copy === 3 && "absolute left-full"
                )}
              >
                {PHOTOS.map((photo) => (
                  <li
                    key={photo.src}
                    className="relative h-60"
                    style={{ width: photo.width }}
                  >
                    <Image
                      src={photo.src}
                      alt=""
                      fill
                      loading="eager"
                      sizes={`${photo.width}px`}
                      className="object-cover"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-8 px-5 text-center">
        <Reveal
          as="p"
          delay={0.15}
          className="max-w-[620px] font-display text-[22px] leading-[1.3] font-medium tracking-[-0.01em] lg:text-[26px] lg:leading-[34px]"
        >
          We don’t design to decorate. We design to move the numbers. Good work
          earns trust quietly, launch after launch.
        </Reveal>
        <Reveal delay={0.25}>
          <CtaButton href="/about">Meet the team</CtaButton>
        </Reveal>
      </div>
    </section>
  )
}
