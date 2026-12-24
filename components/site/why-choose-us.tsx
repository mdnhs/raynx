import Image from "next/image"

import { Reveal } from "@/components/site/reveal-block"
import { CtaButton } from "@/components/site/cta-button"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"

const STRENGTHS = [
  ["Speed", "Fast turnaround from kickoff to launch"],
  ["Flexibility", "Flexible engagement that adapts with you"],
  ["Quality", "Expert-driven and committed to quality"],
  ["Scalability", "Scale the team up or down as you grow"],
  ["Affordability", "Agency-level work without in-house costs"],
]

const ALTERNATIVES = [
  {
    title: "Why not an in-house team?",
    icon: "in-house-team",
    drawback:
      "Full control, but slow to hire, expensive to keep, and hard to scale up or down.",
    answer: "With Raynx: scale up or down as you grow",
  },
  {
    title: "Why not freelancers?",
    icon: "freelancers",
    drawback:
      "Affordable for small tasks, but inconsistent quality and limited availability.",
    answer: "With Raynx: one expert team, start to finish",
  },
  {
    title: "Why not other agencies?",
    icon: "other-agencies",
    drawback:
      "Polished output, but long timelines, rigid contracts and premium pricing.",
    answer: "With Raynx: fast turnaround, flexible engagement",
  },
]

function RaynxPanel() {
  return (
    <div className="flex flex-col gap-8 bg-raynx-blue px-4 py-8 text-white sm:p-12 xl:px-14">
      <div className="flex items-center gap-3 sm:gap-4">
        <Image
          src="/why/raynx-mark.svg"
          alt=""
          width={48}
          height={48}
          className="size-10 sm:size-12"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h3 className="font-display text-lg leading-[29px] font-medium tracking-[-0.02em] sm:text-2xl">
            Why Raynx?
          </h3>
          <p className="text-[13px] leading-[17px] text-white/70">
            One expert team, start to finish
          </p>
        </div>
        <p className="shrink-0 bg-white px-2.5 py-1.5 text-xs leading-4 font-medium tracking-[0.48px] text-raynx-blue">
          5 / 5
        </p>
      </div>

      <ul className="divide-y divide-white/[0.18] border-y border-white/[0.18]">
        {STRENGTHS.map(([criterion, strength]) => (
          <li key={criterion} className="flex items-center gap-4 py-4">
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center bg-white"
            >
              <Image src="/why/check.svg" alt="" width={18} height={18} />
            </span>
            <div className="flex flex-col gap-0.5">
              <p className="text-[11px] leading-[14px] font-medium tracking-[0.66px] text-white/60 uppercase">
                {criterion}
              </p>
              <p className="text-base leading-[21px] font-medium">{strength}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Figma "Why Raynx / V2", node 375:4920.
export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="bg-white">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center gap-10 px-5 py-16 lg:gap-16 lg:py-[120px]">
        <div className="flex flex-col items-center gap-4 text-center">
          <SectionBadge>Why choose us</SectionBadge>
          <RevealHeading
            id="why-title"
            className="font-display text-[length:clamp(2rem,3.9vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] xl:leading-[60px]"
          >
            <RevealWords text="Why teams pick Raynx" className="block" />
            <RevealWords
              text="over the alternatives."
              gradient
              className="mx-auto block w-fit"
            />
          </RevealHeading>
        </div>

        <Reveal stagger className="grid w-full gap-5 lg:grid-cols-2">
          <RaynxPanel />
          <ul className="grid auto-rows-fr gap-5">
            {ALTERNATIVES.map((item) => (
              <li
                key={item.title}
                className="flex flex-col items-start justify-center gap-5 bg-[#f4f4f4] px-5 py-6 sm:flex-row sm:items-center sm:justify-start sm:px-7"
              >
                <span className="flex size-16 shrink-0 items-center justify-center bg-[#e4e4e4]">
                  <Image
                    src={`/why/${item.icon}.svg`}
                    alt=""
                    width={32}
                    height={32}
                  />
                </span>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <h3 className="font-display text-[22px] leading-7 font-medium tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[23px] text-raynx-muted">
                    {item.drawback}
                  </p>
                  <p className="text-[13px] leading-5 font-medium text-raynx-blue">
                    {item.answer}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal stagger className="flex flex-wrap justify-center gap-3">
          <CtaButton href="/contact">Start a project</CtaButton>
          <CtaButton href="/work" variant="secondary">
            See our work
          </CtaButton>
        </Reveal>
      </div>
    </section>
  )
}
