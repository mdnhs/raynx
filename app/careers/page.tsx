import type { Metadata } from "next"
import Image from "next/image"

import { CtaButton } from "@/components/site/cta-button"
import { FeatureCard } from "@/components/site/feature-card"
import { JobList } from "@/components/site/job-list"
import { PageHero } from "@/components/site/page-hero"
import { Parallax } from "@/components/site/parallax"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { Reveal } from "@/components/site/reveal-block"
import { SectionBadge } from "@/components/site/section-badge"
import { SectionTitle } from "@/components/site/section-title"
import { CAREERS_EMAIL } from "@/lib/contact"
import { cn } from "@/lib/utils"

const INTRO =
  "We’re a remote-first team of 40+ designers and engineers. If you care about craft and love shipping, you’ll fit right in."

export const metadata: Metadata = {
  title: "Careers — Raynx",
  description: INTRO,
}

/* Figma "Careers — Desktop 1440", node 315:2973. */

const INNER = "mx-auto w-full max-w-[1240px] px-5"
const SUBTEXT = "block max-w-[640px] text-lg leading-[1.5]"

const COLLAGE = [
  {
    src: "/about/marcus.jpg",
    className: "h-[220px] md:h-[480px] md:w-[24.3%]",
    sizes: "(min-width: 768px) 340px, 50vw",
  },
  {
    src: "/about/michael.jpg",
    className:
      "order-first col-span-2 h-[260px] md:order-none md:h-[480px] md:flex-1",
    sizes: "(min-width: 768px) 50vw, 100vw",
  },
  {
    src: "/about/sofia.jpg",
    className: "h-[220px] md:h-[480px] md:w-[24.3%]",
    sizes: "(min-width: 768px) 340px, 50vw",
  },
]

const PERKS = [
  {
    icon: "/careers/pin.svg",
    title: "Remote-first",
    text: "Work from anywhere, or from our studios in Dhaka, London and Lisbon.",
  },
  {
    icon: "/careers/clock.svg",
    title: "Flexible hours",
    text: "Core hours of 11–3 in your time zone. The rest of the day is yours.",
  },
  {
    icon: "/about/ship.svg",
    title: "Learning budget",
    text: "$1,500 a year for courses, books and conferences — no approval needed.",
  },
  {
    icon: "/about/team.svg",
    title: "Team retreats",
    text: "Twice a year we meet in person to plan, learn and celebrate together.",
  },
  {
    icon: "/about/speed.svg",
    title: "Top-tier gear",
    text: "A new MacBook, a great monitor and any tools you need from day one.",
  },
  {
    icon: "/about/partners.svg",
    title: "Meaningful work",
    text: "Work directly with founders on products that real people use every day.",
  },
]

const STEPS = [
  {
    title: "Apply",
    text: "Send your CV and portfolio or GitHub. A real person reads every application.",
  },
  {
    title: "Intro call",
    text: "A 30-minute chat about you, the role and how we work.",
  },
  {
    title: "Skills review",
    text: "Walk us through past work, or a short paid task — your choice.",
  },
  {
    title: "Meet & offer",
    text: "Meet the team you’ll work with, then receive an offer within 48 hours.",
  },
]

export default function CareersPage() {
  return (
    <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
      <PageHero
        badge="Careers"
        title="Do the best work"
        accent="of your career."
        text={INTRO}
      >
        <CtaButton href="#open-roles">See open roles</CtaButton>
        <CtaButton href="/about#team-title" variant="secondary">
          Meet the team
        </CtaButton>
      </PageHero>

      <Reveal stagger className="grid grid-cols-2 gap-3 md:flex lg:gap-5">
        {COLLAGE.map(({ src, className, sizes }) => (
          <Parallax key={src} className={className}>
            <Image
              src={src}
              alt=""
              fill
              sizes={sizes}
              loading="eager"
              className="object-cover"
            />
          </Parallax>
        ))}
      </Reveal>

      <section
        aria-labelledby="perks-title"
        className="bg-white py-16 lg:py-[120px]"
      >
        <div
          className={cn(INNER, "flex flex-col items-center gap-10 lg:gap-16")}
        >
          <SectionTitle
            id="perks-title"
            badge="Why Raynx"
            title="Perks that"
            accent="actually matter."
            centered
          >
            <span className={SUBTEXT}>
              We hire senior people and treat them that way — with trust,
              flexibility and the tools to do great work.
            </span>
          </SectionTitle>
          <Reveal
            as="ul"
            stagger
            className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {PERKS.map((perk) => (
              <FeatureCard key={perk.title} {...perk} />
            ))}
          </Reveal>
        </div>
      </section>

      <section
        id="open-roles"
        aria-labelledby="roles-title"
        className="bg-white py-16 lg:py-[120px]"
      >
        <div className={INNER}>
          <JobList />
        </div>
      </section>

      <section
        aria-labelledby="hiring-title"
        className="bg-white py-16 lg:py-[120px]"
      >
        <div
          className={cn(INNER, "flex flex-col items-center gap-10 lg:gap-16")}
        >
          <SectionTitle
            id="hiring-title"
            badge="How we hire"
            title="Four steps,"
            accent="no surprises."
            centered
          >
            <span className={SUBTEXT}>
              We respect your time. Most candidates hear back within a week and
              get a decision within three.
            </span>
          </SectionTitle>
          <Reveal
            as="ol"
            stagger
            className="grid w-full grid-cols-1 gap-px border border-raynx-line bg-raynx-line md:grid-cols-2 lg:grid-cols-4"
          >
            {STEPS.map(({ title, text }, index) => (
              <li
                key={title}
                className="flex flex-col gap-3 bg-white px-8 py-10"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-5xl leading-none font-medium tracking-[-0.03em] text-raynx-faint"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl leading-[1.2] font-medium tracking-[-0.02em]">
                  {title}
                </h3>
                <p className="text-[15px] leading-[1.5] text-raynx-muted">
                  {text}
                </p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="open-application-title"
        className="flex flex-col items-center gap-8 bg-raynx-black px-5 py-16 text-center lg:py-[120px]"
      >
        <div className="flex flex-col items-center gap-5">
          <SectionBadge>Open application</SectionBadge>
          <RevealHeading
            id="open-application-title"
            className="font-display text-[length:clamp(2rem,4.5vw,4rem)] leading-[1.08] font-medium tracking-[-0.03em] text-white"
          >
            <RevealWords text="Don’t see your role?" className="block" />
            <RevealWords text="Say hello anyway." gradient className="block" />
          </RevealHeading>
          <Reveal
            as="p"
            delay={0.2}
            className="max-w-[620px] text-lg leading-[1.5] text-raynx-faint"
          >
            We’re always happy to meet talented people. Send your portfolio to{" "}
            {CAREERS_EMAIL} and tell us what you’d love to work on.
          </Reveal>
        </div>
        <Reveal delay={0.3}>
          <CtaButton
            href={`mailto:${CAREERS_EMAIL}?subject=Open%20application`}
          >
            Send open application
          </CtaButton>
        </Reveal>
      </section>
    </main>
  )
}
