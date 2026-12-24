import type { Metadata } from "next"
import Image from "next/image"
import { ViewTransition } from "react"

import { CaseResults } from "@/components/site/case-results"
import { CtaBanner } from "@/components/site/cta-banner"
import { CtaButton } from "@/components/site/cta-button"
import { ProjectCard } from "@/components/site/featured-projects"
import { PageHero } from "@/components/site/page-hero"
import { Parallax } from "@/components/site/parallax"
import { ReadingProgress } from "@/components/site/reading-progress"
import { Reveal } from "@/components/site/reveal-block"
import { SectionTitle } from "@/components/site/section-title"
import { coverName, PROJECTS } from "@/lib/projects"

const INTRO =
  "How we redesigned a sustainable-investing platform and lifted activation by 52% in eight weeks."

export const metadata: Metadata = {
  title: "Aerion: growth that feels natural — Raynx",
  description: INTRO,
}

const FACTS = [
  { label: "Client", value: "Aerion Capital" },
  { label: "Industry", value: "FinTech" },
  { label: "Services", value: "UX, UI, Webflow" },
  { label: "Timeline", value: "8 weeks" },
]

const RESULTS = [
  { value: "+52%", label: "Activation rate" },
  { value: "3.4×", label: "Faster onboarding" },
  { value: "−27%", label: "Monthly churn" },
  { value: "8 wks", label: "From kickoff to launch" },
]

const STORY = [
  {
    id: "challenge",
    title: "The challenge",
    lead: "Aerion had a strong product but a confusing first-time experience. New investors dropped off during a 9-step onboarding, and the marketing site didn’t explain why sustainable portfolios could perform as well as traditional ones.",
    text: "Their team needed a clearer story, a faster sign-up flow and a design system that would let them ship new features without starting from scratch.",
  },
  {
    id: "approach",
    title: "Our approach",
    lead: "We started with 14 user interviews and a funnel audit, which showed that most drop-offs happened at the risk-profile step. We mapped the ideal journey, cut onboarding to four steps and tested three prototypes with real investors.",
    text: "In parallel, we rewrote the website narrative around outcomes — returns, impact and trust — and built a component library in Figma shared with their engineers.",
  },
  {
    id: "solution",
    title: "The solution",
    lead: "A calm, nature-inspired brand system, a rebuilt Webflow marketing site and a simplified web app with progressive onboarding, clear portfolio insights and an impact dashboard.",
    text: "Everything was documented in a design system of 120+ components, so Aerion’s team now ships new screens in days instead of weeks.",
  },
]

const GALLERY = [
  { src: "/hero/wallet.png", alt: "Crypto wallet mobile app", wide: false },
  { src: "/hero/crypto.png", alt: "Crypto trading tablet app", wide: false },
  { src: "/hero/orders.png", alt: "Order management dashboard", wide: true },
]

const MORE = ["Fintech mobile app", "Crypto portfolio tracker"].flatMap(
  (name) => PROJECTS.filter((project) => project.name === name)
)

// Figma "Case Study — Desktop 1440", node 315:2367.
export default function AerionCaseStudyPage() {
  return (
    <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
      <ReadingProgress />
      <PageHero
        badge="Case study · FinTech"
        title="Aerion: growth that"
        accent="feels natural."
        text={INTRO}
        className="gap-14 lg:pt-[120px] lg:pb-20"
      >
        <dl className="grid w-full max-w-[1200px] grid-cols-2 border-t border-l border-raynx-line bg-white text-left lg:grid-cols-4 lg:border-r lg:border-l-0">
          {FACTS.map((fact) => (
            <div
              key={fact.label}
              className="group flex min-w-0 flex-col gap-1.5 border-r border-b border-raynx-line px-4 py-5 transition-colors duration-300 hover:bg-[#f0f3ff] lg:border-r-0 lg:border-l lg:px-7 lg:py-6"
            >
              <dt className="text-xs leading-4 font-medium tracking-[0.04em] text-raynx-faint uppercase transition-colors duration-300 group-hover:text-raynx-blue">
                {fact.label}
              </dt>
              <dd className="font-display text-lg leading-7 font-medium tracking-[-0.01em] lg:text-[22px]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <ViewTransition
        name={coverName("/work/aerion")}
        share="morph"
        default="none"
      >
        <Parallax className="aspect-[4/3] w-full md:aspect-[2/1] xl:aspect-auto xl:h-[760px]">
          <Image
            src="/hero/tower.png"
            alt="Landing page for Aerion"
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover"
          />
        </Parallax>
      </ViewTransition>

      <section aria-label="Results">
        <Reveal>
          <CaseResults results={RESULTS} />
        </Reveal>
      </section>

      <div className="bg-white">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-6 px-5 py-10 lg:gap-16 lg:py-16">
          {STORY.map((part, index) => (
            <Reveal key={part.id}>
              <section
                aria-labelledby={part.id}
                className={
                  "flex flex-col gap-6 py-8 lg:flex-row lg:gap-16 lg:py-14 xl:gap-24" +
                  (index ? " border-t border-raynx-line" : "")
                }
              >
                <div className="flex shrink-0 flex-col gap-3 lg:w-[300px] xl:w-[380px]">
                  <p
                    aria-hidden="true"
                    className="text-[13px] leading-[17px] font-medium text-raynx-muted"
                  >
                    /{String(index + 1).padStart(2, "0")}
                  </p>
                  <h2
                    id={part.id}
                    className="font-display text-[32px] leading-[1.1] font-medium tracking-[-0.03em] lg:text-[40px]"
                  >
                    {part.title}
                  </h2>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-5 text-lg leading-[1.5]">
                  <p>{part.lead}</p>
                  <p className="text-raynx-muted">{part.text}</p>
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal
        as="ul"
        stagger
        className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:gap-5"
      >
        {GALLERY.map((image) => (
          <li
            key={image.src}
            className={
              image.wide
                ? "group relative aspect-[4/3] overflow-hidden md:col-span-2 md:aspect-[2/1] xl:aspect-auto xl:h-[640px]"
                : "group relative aspect-[4/3] overflow-hidden xl:aspect-auto xl:h-[520px]"
            }
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={image.wide ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
              className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:scale-none!"
            />
          </li>
        ))}
      </Reveal>

      <div className="bg-white">
        <Reveal>
          <figure className="mx-auto flex w-full max-w-[1000px] flex-col items-center gap-8 px-5 py-16 text-center lg:gap-10 lg:py-[120px]">
            <span
              aria-hidden="true"
              className="bg-raynx-gradient bg-clip-text font-display text-[96px] leading-[115px] font-medium text-transparent"
            >
              “
            </span>
            <blockquote className="font-display text-2xl leading-[1.25] font-medium tracking-[-0.02em] lg:text-4xl lg:leading-[45px]">
              Raynx didn’t just redesign our product — they rethought how
              investors discover it. Activation jumped in the first month and
              our team still uses their design system every day.
            </blockquote>
            <figcaption className="flex items-center gap-3.5 text-left">
              <Image
                src="/clients/olivia-bennett.png"
                alt=""
                width={52}
                height={52}
                className="size-[52px] object-cover"
              />
              <span className="flex flex-col gap-0.5">
                <span className="text-base leading-[21px] font-medium">
                  Olivia Bennett
                </span>
                <span className="text-sm leading-[18px] text-raynx-muted">
                  CEO, Aerion Capital
                </span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <section aria-labelledby="more-title">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-5 py-16 lg:gap-16 lg:py-[120px]">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
            <SectionTitle
              id="more-title"
              badge="Next up"
              title="More work,"
              accent="more results."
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
            className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2"
          >
            {MORE.map((project) => (
              <li key={project.name} className="min-w-0">
                <ProjectCard project={project} />
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
