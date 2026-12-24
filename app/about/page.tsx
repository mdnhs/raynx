import type { Metadata } from "next"
import Image from "next/image"

import { CountUp } from "@/components/site/stat-value"
import { CtaBanner } from "@/components/site/cta-banner"
import { CtaButton } from "@/components/site/cta-button"
import { FeatureCard } from "@/components/site/feature-card"
import { ImpactStats } from "@/components/site/impact-stats"
import { PageHero } from "@/components/site/page-hero"
import { Parallax } from "@/components/site/parallax"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { Reveal } from "@/components/site/reveal-block"
import { SectionBadge } from "@/components/site/section-badge"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "About — Raynx",
  description:
    "A small studio with big ambitions: designers, engineers and strategists helping startups and growing brands since 2019.",
}

/* Figma "About — Desktop 1440", node 301:653. */

const SECTION_TITLE =
  "font-display text-[length:clamp(2rem,3.9vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] xl:leading-[60px]"
const INNER = "mx-auto w-full max-w-[1240px] px-5"

const COLLAGE = [
  {
    src: "/about/studio.jpg",
    className: "col-span-2 h-[260px] md:h-[480px] md:flex-1",
    sizes: "(min-width: 768px) 50vw, 100vw",
  },
  {
    src: "/about/workshop.jpg",
    className: "h-[220px] md:h-[480px] md:w-[24.3%]",
    sizes: "(min-width: 768px) 340px, 50vw",
  },
  {
    src: "/about/collage-team.jpg",
    className: "h-[220px] md:h-[480px] md:w-[24.3%]",
    sizes: "(min-width: 768px) 340px, 50vw",
  },
]

const MILESTONES = [
  { value: "2019", label: "Founded in Dhaka" },
  { value: "40+", label: "Designers & engineers" },
  { value: "18", label: "Countries served" },
]

const VALUES = [
  {
    icon: "target",
    title: "Outcomes over output",
    text: "We measure success in activation, revenue and retention — not in the number of screens we deliver.",
  },
  {
    icon: "clarity",
    title: "Radical clarity",
    text: "Plain language, honest estimates and weekly demos. You always know where your project stands.",
  },
  {
    icon: "team",
    title: "Small senior teams",
    text: "Every project is led by senior people who’ve shipped before. No juniors learning on your budget.",
  },
  {
    icon: "ship",
    title: "Ship, then refine",
    text: "We launch early, learn from real users and iterate — perfection is a moving target.",
  },
  {
    icon: "speed",
    title: "Speed with care",
    text: "Fast feedback loops, never at the cost of accessibility, performance or code quality.",
  },
  {
    icon: "partners",
    title: "Partners, not vendors",
    text: "Most clients stay with us for years. We think like owners and care about what happens after launch.",
  },
]

// Stand-in photography as in the design, which repeats some frames.
const TEAM = [
  { name: "Michael Hayes", role: "Founder & CEO", photo: "michael" },
  { name: "Nadia Hossain", role: "Head of Design", photo: "nadia" },
  { name: "Marcus Lee", role: "Lead Product Designer", photo: "marcus" },
  { name: "Sofia Alvarez", role: "Engineering Lead", photo: "sofia" },
  { name: "Tanvir Ahmed", role: "Full-stack Developer", photo: "studio" },
  { name: "Emma Clarke", role: "Brand Designer", photo: "collage-team" },
  { name: "Ravi Patel", role: "Growth Strategist", photo: "workshop" },
  { name: "Lena Fischer", role: "Project Manager", photo: "nadia" },
]

export default function AboutPage() {
  return (
    <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
      <PageHero
        badge="About Raynx"
        title="A small studio with"
        accent="big ambitions."
        text="We’re a team of designers, engineers and strategists helping startups and growing brands turn ideas into products people love — since 2019."
      >
        <CtaButton href="/contact">Start a project</CtaButton>
        <CtaButton href="/work" variant="secondary">
          See our work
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
        aria-labelledby="story-title"
        className="bg-white py-16 lg:py-[120px]"
      >
        <div
          className={cn(INNER, "flex flex-col gap-10 lg:flex-row lg:gap-24")}
        >
          <div className="flex shrink-0 flex-col items-start gap-4 lg:w-2/5">
            <SectionBadge>Our story</SectionBadge>
            <RevealHeading id="story-title" className={SECTION_TITLE}>
              <RevealWords text="Built by designers" className="block" />
              <RevealWords text="who ship." gradient className="block" />
            </RevealHeading>
          </div>
          <Reveal stagger className="flex min-w-0 flex-1 flex-col gap-6">
            <p className="font-display text-[22px] leading-[1.3] font-medium tracking-[-0.01em] lg:text-[26px]">
              Raynx started as two designers who were tired of handing beautiful
              files to teams that never shipped them. So we learned to build,
              too.
            </p>
            <p className="text-[17px] leading-[1.5] text-raynx-muted">
              Today we’re a remote-first studio of 40+ people across Dhaka,
              London and Lisbon. We partner with founders from the first sketch
              to the first million users — designing the brand, the product and
              the website, then engineering it to production standards. Small
              senior teams, weekly demos and no hand-off gaps.
            </p>
            <dl className="grid grid-cols-3 gap-4 pt-4 md:gap-6">
              {MILESTONES.map(({ value, label }) => (
                <div
                  key={value}
                  className="flex flex-col-reverse justify-end gap-2 border-t border-raynx-line pt-6"
                >
                  <dt className="text-[15px] leading-[1.5] text-raynx-muted">
                    {label}
                  </dt>
                  <dd className="font-display text-[32px] leading-none font-medium tracking-[-0.03em] md:text-[44px]">
                    <CountUp value={value} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <ImpactStats />

      <section
        aria-labelledby="values-title"
        className="bg-white py-16 lg:py-[120px]"
      >
        <div
          className={cn(INNER, "flex flex-col items-center gap-10 lg:gap-16")}
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <SectionBadge>What we value</SectionBadge>
            <RevealHeading id="values-title" className={SECTION_TITLE}>
              <RevealWords text="The principles behind" className="block" />
              <RevealWords text="every pixel." gradient className="block" />
            </RevealHeading>
            <Reveal
              as="p"
              className="max-w-[640px] text-lg leading-[1.5] text-raynx-muted"
            >
              Six beliefs that shape how we hire, how we work and what we’re
              willing to put our name on.
            </Reveal>
          </div>
          <Reveal
            as="ul"
            stagger
            className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {VALUES.map(({ icon, title, text }) => (
              <FeatureCard
                key={icon}
                icon={`/about/${icon}.svg`}
                title={title}
                text={text}
              />
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="team-title" className="py-16 lg:py-[120px]">
        <div className={cn(INNER, "flex flex-col gap-10 lg:gap-16")}>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div className="flex flex-col items-start gap-4">
              <SectionBadge>The team</SectionBadge>
              <RevealHeading id="team-title" className={SECTION_TITLE}>
                <RevealWords text="The people behind" className="block" />
                <RevealWords text="every launch." gradient className="block" />
              </RevealHeading>
            </div>
            <Reveal>
              <CtaButton href="/careers" variant="secondary">
                Join the team
              </CtaButton>
            </Reveal>
          </div>
          <Reveal
            as="ul"
            stagger
            className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-6 lg:grid-cols-4 lg:gap-y-12"
          >
            {TEAM.map(({ name, role, photo }) => (
              <li key={name} className="group flex min-w-0 flex-col gap-5">
                <div className="relative h-[220px] overflow-hidden md:h-[340px]">
                  <Image
                    src={`/about/${photo}.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 282px, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-active:scale-110 motion-reduce:scale-none! motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-raynx-gradient transition-[scale] duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-col gap-1 transition-[translate] duration-500 ease-out group-hover:translate-x-1.5 motion-reduce:translate-none!">
                  <h3 className="font-display text-lg leading-[1.27] font-medium tracking-[-0.01em] transition-colors duration-500 group-hover:text-raynx-blue md:text-[22px]">
                    {name}
                  </h3>
                  <p className="text-[15px] leading-[1.5] text-raynx-muted">
                    {role}
                  </p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
