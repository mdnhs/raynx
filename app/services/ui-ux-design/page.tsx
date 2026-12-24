import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { CountUp } from "@/components/site/stat-value"
import { CtaBanner } from "@/components/site/cta-banner"
import { CtaButton } from "@/components/site/cta-button"
import { Faq } from "@/components/site/faq"
import { FeatureCard } from "@/components/site/feature-card"
import { ProjectCard } from "@/components/site/featured-projects"
import { GridBackdrop } from "@/components/site/grid-backdrop"
import { PhaseList } from "@/components/site/phase-list"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { Reveal } from "@/components/site/reveal-block"
import { SectionTitle } from "@/components/site/section-title"
import { cn } from "@/lib/utils"

const INTRO =
  "Research-backed UI/UX for web and mobile — from the first user interview to pixel-perfect screens your developers can build with confidence."

export const metadata: Metadata = {
  title: "UI/UX design — Raynx",
  description: INTRO,
}

/* Figma "Service Detail — UI/UX Design — Desktop 1440", node 316:2925. */

const INNER = "mx-auto w-full max-w-[1240px] px-5"
const HEADER = "flex flex-wrap items-end justify-between gap-x-12 gap-y-6"

const STATS = [
  { value: "80+", label: "products designed" },
  { value: "4.9/5", label: "client rating" },
  { value: "3–6 wks", label: "typical timeline" },
]

const INCLUDED = [
  {
    icon: "/about/target.svg",
    title: "User research",
    text: "Interviews, surveys and analytics reviews that uncover what your users actually need.",
  },
  {
    icon: "/about/partners.svg",
    title: "Wireframes & flows",
    text: "Sitemaps, user journeys and low-fidelity wireframes to lock structure before visuals.",
  },
  {
    icon: "/about/speed.svg",
    title: "UI design",
    text: "Polished, on-brand interfaces for web and mobile, built on a reusable design system.",
  },
  {
    icon: "/about/clarity.svg",
    title: "Prototyping",
    text: "Clickable Figma prototypes you can share with investors, users and your team.",
  },
  {
    icon: "/about/team.svg",
    title: "Usability testing",
    text: "Moderated tests with 5–10 real users, with clear findings and fixes.",
  },
  {
    icon: "/about/ship.svg",
    title: "Developer handoff",
    text: "Specs, tokens and annotated components — plus Q&A support during the build.",
  },
]

const PHASES = [
  {
    title: "Discover",
    duration: "Week 1",
    text: "Stakeholder interviews, user research and a competitor teardown give us a sharp, shared brief.",
    deliverables: ["Research report", "Personas", "Problem statement"],
  },
  {
    title: "Define",
    duration: "Week 2",
    text: "We map user journeys and information architecture, then prioritise features for the first release.",
    deliverables: ["User flows", "Sitemap", "Wireframes"],
  },
  {
    title: "Design",
    duration: "Weeks 3–5",
    text: "High-fidelity UI and a clickable prototype, refined through two rounds of feedback and user testing.",
    deliverables: ["UI design", "Prototype", "Usability test"],
  },
  {
    title: "Deliver",
    duration: "Week 6",
    text: "A documented design system and developer-ready files, plus support while your team builds.",
    deliverables: ["Design system", "Dev handoff", "Build support"],
  },
]

const PROJECTS = [
  {
    name: "Fitness tracking app",
    tags: ["HealthTech", "Mobile app"],
    image: "/hero/cycling.png",
    alt: "Cycling tracker mobile app",
  },
  {
    name: "Order management SaaS",
    tags: ["SaaS", "Web app"],
    image: "/hero/orders.png",
    alt: "Order management dashboard",
  },
]

export default function UiUxDesignPage() {
  return (
    <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
      <section
        aria-labelledby="page-title"
        className="relative py-16 [clip-path:inset(0_-20px)] lg:py-[100px]"
      >
        <GridBackdrop className="h-full lg:-inset-x-5 lg:h-[660px]" />
        <div
          className={cn(
            INNER,
            "relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:grid-cols-[minmax(0,1fr)_560px]"
          )}
        >
          <div className="flex min-w-0 flex-col items-start gap-8">
            <div className="flex flex-col items-start gap-5">
              <Reveal margin="0px">
                <nav
                  aria-label="Breadcrumb"
                  className="text-sm leading-[18px] font-medium text-raynx-muted"
                >
                  <Link
                    href="/services"
                    className="transition-colors hover:text-raynx-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-raynx-blue"
                  >
                    Services
                  </Link>
                  <span aria-hidden="true" className="mx-2">
                    /
                  </span>
                  <span aria-current="page">UI/UX design</span>
                </nav>
              </Reveal>
              <RevealHeading
                as="h1"
                by="word"
                id="page-title"
                className="font-display text-[length:clamp(2.5rem,5.6vw,5rem)] leading-none font-medium tracking-[-0.04em]"
              >
                <RevealWords text="Product design" className="block" />
                <RevealWords
                  text="users love."
                  gradient
                  className="block w-fit"
                />
              </RevealHeading>
              <Reveal
                as="p"
                delay={0.5}
                margin="0px"
                className="text-lg leading-[1.5] tracking-[-0.005em] text-raynx-gray lg:text-xl"
              >
                {INTRO}
              </Reveal>
            </div>
            <Reveal delay={0.6} margin="0px" className="flex flex-wrap gap-3">
              <CtaButton href="/contact">Start a project</CtaButton>
              <CtaButton href="/work" variant="secondary">
                See case studies
              </CtaButton>
            </Reveal>
            <Reveal delay={0.7} margin="0px">
              <dl className="flex flex-wrap gap-x-10 gap-y-4 pt-6">
                {STATS.map(({ value, label }) => (
                  <div key={label} className="flex flex-col-reverse gap-1">
                    <dt className="text-sm leading-[18px] text-raynx-muted">
                      {label}
                    </dt>
                    <dd className="font-display text-[32px] leading-[1.1] font-medium tracking-[-0.02em]">
                      <CountUp value={value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <Reveal
            delay={0.3}
            duration={1}
            margin="0px"
            className="relative aspect-square w-full"
          >
            <Image
              src="/hero/cycling.png"
              alt="Screens from a cycling fitness app"
              fill
              loading="eager"
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="included-title"
        className="bg-white py-16 lg:py-[120px]"
      >
        <div
          className={cn(INNER, "flex flex-col items-center gap-10 lg:gap-16")}
        >
          <SectionTitle
            id="included-title"
            badge="What’s included"
            title="Everything from"
            accent="research to handoff."
            centered
          >
            <span className="block max-w-[640px] text-lg leading-[1.5]">
              One senior team covers the whole design process, so nothing gets
              lost between steps.
            </span>
          </SectionTitle>
          <Reveal
            as="ul"
            stagger
            className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {INCLUDED.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="phases-title" className="py-16 lg:py-[120px]">
        <div className={cn(INNER, "flex flex-col gap-10 lg:gap-14")}>
          <div className={HEADER}>
            <SectionTitle
              id="phases-title"
              badge="How it works"
              title="From brief to"
              accent="build-ready."
            />
            <Reveal>
              <CtaButton href="/process" variant="secondary">
                See full process
              </CtaButton>
            </Reveal>
          </div>
          <PhaseList phases={PHASES} />
        </div>
      </section>

      <section
        aria-labelledby="related-title"
        className="bg-white py-16 lg:py-[120px]"
      >
        <div className={cn(INNER, "flex flex-col gap-10 lg:gap-16")}>
          <div className={HEADER}>
            <SectionTitle
              id="related-title"
              badge="Selected work"
              title="UI/UX projects"
              accent="we’re proud of."
            />
            <Reveal>
              <CtaButton href="/work" variant="secondary">
                View all work
              </CtaButton>
            </Reveal>
          </div>
          <Reveal
            as="ul"
            stagger
            className="grid gap-x-6 gap-y-10 md:grid-cols-2"
          >
            {PROJECTS.map((project) => (
              <li key={project.name} className="min-w-0">
                <ProjectCard project={project} />
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <Faq askHref="/contact" />

      <CtaBanner />
    </main>
  )
}
