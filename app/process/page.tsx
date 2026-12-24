import type { Metadata } from "next"

import { CountUp } from "@/components/site/stat-value"
import { CtaBanner } from "@/components/site/cta-banner"
import { CtaButton } from "@/components/site/cta-button"
import { FeatureCard } from "@/components/site/feature-card"
import { PageHero } from "@/components/site/page-hero"
import { PhaseList } from "@/components/site/phase-list"
import { Reveal } from "@/components/site/reveal-block"
import { RowGlide } from "@/components/site/row-glide"
import { SectionTitle } from "@/components/site/section-title"

export const metadata: Metadata = {
  title: "Process — Raynx",
  description:
    "Six well-defined phases, weekly demos and one team that owns design and development end to end.",
}

/* Figma "Process — Desktop 1440", node 304:1673. */

const INNER = "mx-auto w-full max-w-[1240px] px-5"

const GLANCE = [
  { value: "2–12 wks", label: "Typical project timeline" },
  { value: "Weekly", label: "Demos and check-ins" },
  { value: "1 team", label: "Design + development" },
  { value: "30 days", label: "Free support after launch" },
]

const PHASES = [
  {
    title: "Discovery & research",
    duration: "Week 1",
    text: "We dig into your business, users and market. Stakeholder interviews, competitor teardown and analytics review give us a sharp brief.",
    deliverables: [
      "Project brief",
      "Competitor audit",
      "User personas",
      "Success metrics",
    ],
  },
  {
    title: "Strategy & planning",
    duration: "Week 2",
    text: "We turn insights into a product strategy: positioning, feature priorities, information architecture and a realistic, fixed-price roadmap.",
    deliverables: [
      "Product roadmap",
      "Sitemap",
      "User flows",
      "Scope & estimate",
    ],
  },
  {
    title: "UI/UX design",
    duration: "Weeks 3–5",
    text: "Wireframes first, then high-fidelity UI and a clickable prototype. We test with real users before a single line of code is written.",
    deliverables: ["Wireframes", "UI design", "Prototype", "Usability testing"],
  },
  {
    title: "Development",
    duration: "Weeks 5–10",
    text: "Our engineers build in two-week sprints, with a staging link you can click every Friday. Clean, documented and scalable code.",
    deliverables: ["Frontend", "Backend & APIs", "CMS setup", "QA testing"],
  },
  {
    title: "Launch",
    duration: "Week 11",
    text: "We handle deployment, analytics, SEO and performance checks — then launch together and monitor everything closely in the first days.",
    deliverables: ["Deployment", "Analytics", "SEO", "Performance"],
  },
  {
    title: "Grow & iterate",
    duration: "Ongoing",
    text: "After launch we study the data, run experiments and keep improving. Every project includes 30 days of free support.",
    deliverables: ["A/B testing", "Iterations", "Support", "Reporting"],
  },
]

const COLLABORATION = [
  {
    icon: "demos",
    title: "Weekly demos",
    text: "Every Friday we walk you through progress on a short call, and you get a clickable link to try it yourself.",
  },
  {
    icon: "workspace",
    title: "One shared workspace",
    text: "Figma files, roadmap, staging links and docs live in one place you can open any time — nothing hidden.",
  },
  {
    icon: "slack",
    title: "A direct Slack channel",
    text: "Talk directly with the designers and engineers on your project. Most questions are answered within the hour.",
  },
]

const TIMELINES = [
  { type: "Landing page", duration: "2–3 weeks", price: "$3,000" },
  { type: "Marketing website", duration: "4–6 weeks", price: "$8,000" },
  { type: "Brand identity", duration: "3–4 weeks", price: "$5,000" },
  { type: "Product redesign", duration: "6–10 weeks", price: "$15,000" },
  { type: "MVP (web or mobile)", duration: "8–12 weeks", price: "$25,000" },
]

export default function ProcessPage() {
  return (
    <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
      <PageHero
        badge="Our process"
        title="A clear process,"
        accent="from idea to launch."
        text="No black boxes. Six well-defined phases, weekly demos and one team that owns design and development end to end."
      >
        <CtaButton href="/contact">Start a project</CtaButton>
        <CtaButton href="/work" variant="secondary">
          See our work
        </CtaButton>
      </PageHero>

      <section aria-label="At a glance" className="bg-white">
        <Reveal as="ul" stagger className="grid grid-cols-2 lg:grid-cols-4">
          {GLANCE.map(({ value, label }) => (
            <li
              key={value}
              className="flex min-w-0 flex-col gap-2.5 border-raynx-line px-5 py-8 not-first:border-l max-lg:nth-3:border-l-0 max-lg:nth-[n+3]:border-t lg:px-10 lg:py-12"
            >
              <p className="font-display text-[32px] leading-none font-medium tracking-[-0.03em] lg:text-5xl">
                <CountUp value={value} />
              </p>
              <p className="text-[15px] leading-[1.5] text-raynx-muted">
                {label}
              </p>
            </li>
          ))}
        </Reveal>
      </section>

      <section aria-labelledby="phases-title" className="py-16 lg:py-[120px]">
        <div className={`${INNER} flex flex-col gap-10 lg:gap-14`}>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <SectionTitle
              id="phases-title"
              badge="Step by step"
              title="Six phases,"
              accent="zero guesswork."
            />
            <Reveal>
              <CtaButton href="/contact" variant="secondary">
                Book a free call
              </CtaButton>
            </Reveal>
          </div>

          <PhaseList phases={PHASES} />
        </div>
      </section>

      <section
        aria-labelledby="collaboration-title"
        className="bg-white py-16 lg:py-[120px]"
      >
        <div className={`${INNER} flex flex-col items-center gap-10 lg:gap-16`}>
          <div className="flex flex-col items-center gap-4 text-center">
            <SectionTitle
              id="collaboration-title"
              badge="How we collaborate"
              title="Always in the loop,"
              accent="never in the dark."
              centered
            />
            <Reveal
              as="p"
              className="max-w-[640px] text-lg leading-[1.5] text-raynx-muted"
            >
              You’ll never have to chase us for an update. Here’s how we keep
              projects transparent from day one.
            </Reveal>
          </div>
          <Reveal as="ul" stagger className="grid w-full gap-6 md:grid-cols-3">
            {COLLABORATION.map(({ icon, title, text }) => (
              <FeatureCard
                key={icon}
                icon={`/process/${icon}.svg`}
                title={title}
                text={text}
              />
            ))}
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="timelines-title"
        className="bg-white py-16 lg:py-[120px]"
      >
        <div
          className={`${INNER} flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-24`}
        >
          <div className="flex flex-col items-start gap-6 lg:w-[35%] lg:shrink-0">
            <SectionTitle
              id="timelines-title"
              badge="Timelines"
              title="How long will"
              accent="it take?"
            />
            <Reveal
              as="p"
              className="text-[17px] leading-[1.5] text-raynx-muted"
            >
              Every project is scoped individually, but these ranges cover most
              of what we build. You’ll get a fixed timeline and quote after our
              first call.
            </Reveal>
            <Reveal className="pt-3">
              <CtaButton href="/contact">Get a quote</CtaButton>
            </Reveal>
          </div>

          <Reveal className="relative isolate min-w-0 flex-1">
            <RowGlide className="-z-10 bg-[#f0f3ff]" />
            <table className="w-full border-collapse text-left">
              <thead className="text-xs leading-4 tracking-[0.04em] text-raynx-faint uppercase">
                <tr className="border-b border-raynx-line">
                  <th scope="col" className="pb-4 font-medium">
                    Project type
                  </th>
                  <th
                    scope="col"
                    className="pb-4 pl-3 font-medium md:w-[164px] md:pl-6"
                  >
                    Duration
                  </th>
                  <th
                    scope="col"
                    className="pb-4 pl-3 text-right font-medium md:w-[164px] md:pl-6"
                  >
                    Starting at
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm leading-[1.5] text-raynx-muted md:text-base">
                {TIMELINES.map(({ type, duration, price }) => (
                  <tr
                    key={type}
                    data-row
                    className="group border-b border-raynx-line transition-colors duration-300 hover:text-raynx-black"
                  >
                    <th
                      scope="row"
                      className="py-5 font-display text-lg leading-[1.27] font-medium tracking-[-0.01em] text-raynx-black transition-[color,translate] duration-300 group-hover:translate-x-3 group-hover:text-raynx-blue motion-reduce:translate-none! md:py-7 md:text-[22px]"
                    >
                      {type}
                    </th>
                    <td className="pl-3 md:pl-6">{duration}</td>
                    <td className="pl-3 text-right md:pl-6">
                      <CountUp value={price} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
