import type { Metadata } from "next"
import Image from "next/image"

import { CountUp } from "@/components/site/stat-value"
import { ComparisonTable } from "@/components/site/comparison-table"
import { CtaBanner } from "@/components/site/cta-banner"
import { CtaButton } from "@/components/site/cta-button"
import { PageHero } from "@/components/site/page-hero"
import { Reveal } from "@/components/site/reveal-block"
import { SectionTitle } from "@/components/site/section-title"
import { ServiceList } from "@/components/site/service-list"
import { Spotlight } from "@/components/site/spotlight"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Services — Raynx",
  description:
    "Strategy, design, development and growth under one roof: UI/UX design, MVP and website development, brand design and growth marketing.",
}

/* Figma "Services — Desktop 1440", node 302:888, with the V2 list (321:4274)
   and V2 stack (322:4366). */

const INNER = "mx-auto w-full max-w-[1240px] px-5"
const BAND = "bg-white py-16 lg:py-[120px]"

const STACK = [
  { group: "Design", tools: ["Figma", "Framer", "Adobe CC", "Spline"] },
  { group: "Frontend", tools: ["React", "Next.js", "Flutter", "Tailwind CSS"] },
  {
    group: "Backend & data",
    tools: ["Node.js", "Supabase", "PostgreSQL", "Stripe"],
  },
  {
    group: "CMS & no-code",
    tools: ["Webflow", "WordPress", "Shopify", "Sanity"],
  },
  { group: "Growth", tools: ["GA4", "Hotjar", "HubSpot", "Google Ads"] },
]

const PLANS = [
  {
    name: "Sprint",
    price: "$4,800",
    unit: "/ project",
    text: "A focused 2–4 week engagement to design or ship one well-defined thing.",
    features: [
      "Landing page or feature design",
      "Clickable Figma prototype",
      "Design system starter",
      "2 rounds of revisions",
      "Developer handoff",
    ],
    cta: "Start a sprint",
  },
  {
    name: "Product partner",
    price: "$9,500",
    unit: "/ month",
    text: "A senior designer and developer working on your product every week.",
    features: [
      "Dedicated designer + developer",
      "Weekly demos & roadmap",
      "Unlimited design requests",
      "Web & mobile development",
      "Pause or cancel anytime",
    ],
    cta: "Become a partner",
    featured: true,
  },
  {
    name: "Dedicated team",
    price: "Custom",
    unit: "/ tailored",
    text: "A cross-functional squad embedded in your company for bigger builds.",
    features: [
      "Squad of 3–8 specialists",
      "Embedded in your tools & rituals",
      "Product, design & engineering",
      "Monthly reporting & KPIs",
      "Scale up or down quarterly",
    ],
    cta: "Talk to us",
  },
]

export default function ServicesPage() {
  return (
    <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
      <PageHero
        badge="Services"
        title="Everything you need"
        accent="to launch and grow."
        text="Strategy, design, development and growth under one roof — so your product, brand and website feel like one thing, built by one team."
      >
        <CtaButton href="/contact">Start a project</CtaButton>
        <CtaButton href="#pricing" variant="secondary">
          View pricing
        </CtaButton>
      </PageHero>

      <section aria-labelledby="services-title" className={BAND}>
        <div className={cn(INNER, "flex flex-col gap-10 lg:gap-16")}>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <SectionTitle
              id="services-title"
              badge="What we do"
              title="Five ways we"
              accent="help you grow."
              className="max-w-[560px]"
            >
              One senior team for strategy, design, development and growth —
              pick one service or combine them.
            </SectionTitle>
            <Reveal>
              <CtaButton href="/contact" variant="secondary">
                Book a free call
              </CtaButton>
            </Reveal>
          </div>
          <ServiceList />
        </div>
      </section>

      <section aria-labelledby="stack-title" className={BAND}>
        <div
          className={cn(INNER, "flex flex-col gap-10 lg:flex-row lg:gap-24")}
        >
          <SectionTitle
            id="stack-title"
            badge="Our stack"
            title="Tools we know"
            accent="inside out."
            className="shrink-0 lg:w-[38%] xl:w-[440px]"
          >
            We pick the stack that fits your product and team — not the other
            way around.
          </SectionTitle>
          <Reveal
            as="ul"
            stagger
            className="min-w-0 flex-1 border-b border-raynx-line"
          >
            {STACK.map(({ group, tools }) => (
              <li
                key={group}
                className="flex flex-col gap-3 border-t border-raynx-line py-6 md:flex-row md:items-center md:gap-6"
              >
                <h3 className="text-base leading-[25px] font-medium md:w-[180px] md:shrink-0 lg:w-[120px] xl:w-[180px]">
                  {group}
                </h3>
                <ul className="flex flex-1 flex-wrap gap-2">
                  {tools.map((tool) => (
                    <li
                      key={tool}
                      className="border border-raynx-line bg-white px-3 py-[7px] text-[13px] leading-[17px] font-medium"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="pricing" aria-labelledby="pricing-title" className={BAND}>
        <div
          className={cn(INNER, "flex flex-col items-center gap-10 lg:gap-16")}
        >
          <SectionTitle
            id="pricing-title"
            badge="Engagement models"
            title="Simple pricing,"
            accent="no surprises."
            centered
            className="max-w-[640px]"
          >
            Pick the model that fits your stage. Every engagement starts with a
            free 30-minute call and a fixed quote.
          </SectionTitle>
          <Reveal as="ul" stagger className="grid w-full gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => {
              const dark = plan.featured
              const muted = dark ? "text-raynx-faint" : "text-raynx-muted"
              return (
                <li
                  key={plan.name}
                  className={cn(
                    "group gradient-ring relative isolate flex min-w-0 flex-col items-start gap-8 border p-6 xl:p-10",
                    "transition-[translate,box-shadow,border-color] duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_24px_48px_-24px_rgb(11_11_11/0.25)] motion-reduce:translate-none! motion-reduce:transition-none",
                    dark
                      ? "border-[#2b2b2b] bg-raynx-black text-white"
                      : "border-raynx-line bg-white"
                  )}
                >
                  <Spotlight tone={dark ? "light" : "blue"} />
                  <div className="flex w-full flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-[22px] leading-[1.27] font-medium tracking-[-0.01em]">
                      {plan.name}
                    </h3>
                    {dark && (
                      <span className="bg-raynx-blue px-2.5 py-1.5 text-xs leading-4 font-medium">
                        Most popular
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-3">
                    <p className="flex flex-wrap items-baseline gap-x-2">
                      <span className="font-display text-5xl leading-none font-medium tracking-[-0.03em] xl:text-[56px]">
                        <CountUp value={plan.price} />
                      </span>
                      <span className={cn("text-[15px] leading-[1.5]", muted)}>
                        {plan.unit}
                      </span>
                    </p>
                    <p className={cn("text-base leading-[1.5]", muted)}>
                      {plan.text}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-px w-full",
                      dark ? "bg-[#2b2b2b]" : "bg-raynx-line"
                    )}
                  />
                  <ul className="flex w-full flex-col gap-3.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-[15px] leading-[1.5]"
                      >
                        <Image
                          src="/services/feature-check.svg"
                          alt=""
                          width={20}
                          height={20}
                          className="size-5 shrink-0"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <CtaButton
                    href="/contact"
                    variant={dark ? "primary" : "secondary"}
                    className="mt-auto"
                  >
                    {plan.cta}
                  </CtaButton>
                </li>
              )
            })}
          </Reveal>
          <Reveal
            as="p"
            className="text-center text-sm leading-[21px] text-raynx-faint"
          >
            All prices in USD, excluding VAT. Non-profit and early-stage
            discounts available.
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="compare-title" className={BAND}>
        <div
          className={cn(INNER, "flex flex-col items-center gap-10 lg:gap-14")}
        >
          <SectionTitle
            id="compare-title"
            badge="Why choose us"
            title="Why teams pick Raynx"
            accent="over the alternatives."
            centered
          />
          <ComparisonTable />
          <Reveal>
            <CtaButton href="/contact">Book a call</CtaButton>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
