import type { Metadata } from "next"
import Link from "next/link"

import { Reveal } from "@/components/site/reveal-block"
import { CtaButton } from "@/components/site/cta-button"
import { GridBackdrop } from "@/components/site/grid-backdrop"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"

export const metadata: Metadata = { title: "Page not found — Raynx" }

const QUICK_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "Insights", href: "/insights" },
]

/* Figma "404 — Desktop 1440", node 316:4226. */
export default function NotFound() {
  return (
    <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
      <section
        aria-labelledby="page-title"
        className="relative flex flex-col items-center gap-10 px-5 py-16 text-center [clip-path:inset(0_-20px)] lg:pt-[120px] lg:pb-40"
      >
        <GridBackdrop className="h-full lg:-inset-x-5 lg:h-[660px]" />
        <div className="relative">
          <SectionBadge>Error 404</SectionBadge>
        </div>
        <Reveal
          as="p"
          y={48}
          duration={1}
          margin="0px"
          aria-hidden="true"
          className="relative bg-raynx-gradient bg-clip-text font-display text-[length:clamp(7rem,19.4vw,17.5rem)] leading-[0.9] font-medium tracking-[-0.06em] text-transparent"
        >
          404
        </Reveal>
        <div className="relative flex flex-col items-center gap-5">
          <RevealHeading
            as="h1"
            by="word"
            id="page-title"
            className="font-display text-[length:clamp(2rem,3.9vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em]"
          >
            <RevealWords text="This page took" className="block" />
            <RevealWords text="a wrong turn." gradient className="block" />
          </RevealHeading>
          <Reveal
            as="p"
            delay={0.5}
            margin="0px"
            className="max-w-[560px] text-lg leading-[1.5] tracking-[-0.005em] text-raynx-gray lg:text-xl"
          >
            The page you’re looking for doesn’t exist or has been moved. Let’s
            get you back on track.
          </Reveal>
        </div>
        <Reveal
          delay={0.6}
          margin="0px"
          className="relative flex flex-wrap justify-center gap-3"
        >
          <CtaButton href="/">Back to home</CtaButton>
          <CtaButton href="/contact" variant="secondary">
            Contact us
          </CtaButton>
        </Reveal>
        <Reveal delay={0.7} margin="0px" className="relative">
          <nav
            aria-label="Popular pages"
            className="relative flex flex-wrap items-center justify-center gap-2"
          >
            <p className="text-sm leading-[18px] font-medium text-raynx-muted">
              Or try:
            </p>
            {QUICK_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="bg-[#f4f4f4] px-3.5 py-[9px] text-[13px] leading-[17px] font-medium transition-colors hover:bg-raynx-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-raynx-blue"
              >
                {label}
              </Link>
            ))}
          </nav>
        </Reveal>
      </section>
    </main>
  )
}
