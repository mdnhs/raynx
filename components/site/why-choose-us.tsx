import Image from "next/image"

import { Reveal } from "@/components/site/reveal-block"
import { CtaButton } from "@/components/site/cta-button"
import { GridBackdrop } from "@/components/site/grid-backdrop"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"
import { cn } from "@/lib/utils"

const rows = [
  {
    criterion: "Speed",
    usual: "Slow hiring and long timelines",
    raynx: "Fast turnaround from kickoff to launch",
  },
  {
    criterion: "Flexibility",
    usual: "Rigid contracts and fixed scopes",
    raynx: "Flexible engagement that adapts with you",
  },
  {
    criterion: "Quality",
    usual: "Inconsistent, hit-or-miss output",
    raynx: "Expert-driven and committed to quality",
  },
  {
    criterion: "Scalability",
    usual: "Hard to scale up or down",
    raynx: "Scale the team up or down as you grow",
  },
  {
    criterion: "Affordability",
    usual: "Expensive to keep, or premium pricing",
    raynx: "Agency-level work without in-house costs",
  },
]

function Panel({ side }: { side: "usual" | "raynx" }) {
  const brand = side === "raynx"
  return (
    <div
      className={cn(
        "flex flex-col gap-8 px-4 py-8 sm:p-12 lg:px-10 xl:px-14",
        brand ? "bg-raynx-blue text-white" : "border border-[#ededed] bg-white"
      )}
    >
      <div className="flex items-center gap-3 sm:gap-4">
        {brand ? (
          <Image
            src="/why/raynx-mark.svg"
            alt=""
            width={48}
            height={48}
            className="size-10 sm:size-12"
          />
        ) : (
          <span className="flex size-10 shrink-0 items-center justify-center bg-[#e4e4e4] sm:size-12">
            <Image src="/why/in-house-team.svg" alt="" width={24} height={24} />
          </span>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h3
            className={cn(
              "font-display text-lg leading-[29px] font-medium tracking-[-0.02em] sm:text-2xl",
              !brand && "text-[#3a3a3a]"
            )}
          >
            {brand ? "The Raynx way" : "The usual way"}
          </h3>
          <p
            className={cn(
              "text-[13px] leading-[17px]",
              brand ? "text-white/70" : "text-raynx-muted"
            )}
          >
            {brand
              ? "One expert team, start to finish"
              : "In-house teams, freelancers & other agencies"}
          </p>
        </div>
        <p
          className={cn(
            "shrink-0 px-2 py-1.5 text-xs leading-4 font-medium tracking-[0.48px] sm:px-2.5",
            brand ? "bg-white text-raynx-blue" : "bg-[#f4f4f4] text-raynx-muted"
          )}
        >
          {brand ? "5 / 5" : "0 / 5"}
        </p>
      </div>

      <ul
        className={cn(
          "divide-y border-y",
          brand
            ? "divide-white/[0.18] border-white/[0.18]"
            : "divide-[#ededed] border-[#ededed]"
        )}
      >
        {rows.map((row) => (
          <li key={row.criterion} className="flex items-center gap-4 py-4">
            <span
              aria-hidden="true"
              className={cn(
                "flex size-9 shrink-0 items-center justify-center",
                brand ? "bg-white" : "bg-[#e6e6e6]"
              )}
            >
              <Image
                src={brand ? "/why/check-blue.svg" : "/why/cross.svg"}
                alt=""
                width={18}
                height={18}
              />
            </span>
            <div className="flex flex-col gap-0.5">
              <p
                className={cn(
                  "text-[11px] leading-[14px] font-medium tracking-[0.66px] uppercase",
                  brand ? "text-white/60" : "text-raynx-faint"
                )}
              >
                {row.criterion}
              </p>
              <p
                className={cn(
                  "text-base leading-[21px]",
                  brand ? "font-medium" : "text-raynx-muted"
                )}
              >
                {row[side]}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Figma "Why Choose Us", node 270:1855.
export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-title"
      className="relative overflow-clip bg-white"
    >
      <GridBackdrop className="h-full lg:h-[1165px]" />

      <div className="relative mx-auto flex w-full max-w-[1240px] flex-col items-center gap-10 px-5 py-16 lg:gap-16 lg:py-[120px]">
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

        <Reveal
          stagger
          className="relative grid w-full drop-shadow-[0_24px_30px_rgba(0,0,0,0.06)] lg:grid-cols-2"
        >
          <Panel side="usual" />
          <div
            aria-hidden="true"
            className="relative z-10 h-0 lg:absolute lg:top-[calc(50%+0.5px)] lg:left-1/2 lg:w-0"
          >
            <span className="absolute top-0 left-1/2 flex size-16 -translate-1/2 items-center justify-center border-6 border-[#f7f7f7] bg-raynx-black font-display text-xl leading-6 font-medium text-white">
              VS
            </span>
          </div>
          <Panel side="raynx" />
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
