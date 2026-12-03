"use client"

import { Tabs } from "@base-ui/react/tabs"
import Image from "next/image"

import { Reveal } from "@/components/site/reveal-block"
import { ArrowButton, CtaButton } from "@/components/site/cta-button"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"
import { cn } from "@/lib/utils"

const CASES = [
  {
    id: "saas",
    name: "SaaS",
    accent: "bg-raynx-gradient",
    type: "Web platform",
    title: "One dashboard for every revenue team",
    image: { src: "/hero/supplements.png", alt: "Supplement store interface" },
    quote:
      "“Our team finally works from one source of truth. Onboarding time dropped by half within a month.”",
    client: "Olivia Bennett",
    role: "CEO, Northwind",
    avatar: "/clients/olivia-bennett.png",
    avatarBg: "bg-[#fff1e8]",
    metrics: [
      ["+52%", "user activation"],
      ["3.4×", "faster onboarding"],
      ["−27%", "monthly churn"],
    ],
  },
  {
    id: "fintech",
    name: "FinTech",
    accent: "bg-[#5b3de0]",
    type: "Mobile banking",
    title: "Banking that feels effortless",
    image: { src: "/hero/tower.png", alt: "Landing page for Aerion" },
    quote:
      "“Raynx made complex money flows feel simple. Our ratings jumped the month we launched.”",
    client: "Marcus Lee",
    role: "CEO, Ledgerly",
    avatar: "/clients/marcus-lee.png",
    avatarBg: "bg-[#fff1e8]",
    metrics: [
      ["+64%", "daily active users"],
      ["4.9", "app store rating"],
      ["2×", "faster transfers"],
    ],
  },
  {
    id: "edtech",
    name: "EdTech",
    accent: "bg-raynx-orange",
    type: "Learning platform",
    title: "Learning people actually finish",
    image: {
      src: "/hero/architecture.png",
      alt: "Architecture studio website",
    },
    quote:
      "“Completion was our biggest problem. The new experience fixed it in a single release.”",
    client: "Hannah Brooks",
    role: "Head of Product, Learnly",
    avatar: "/clients/hannah-brooks.png",
    avatarBg: "bg-[#f3edff]",
    metrics: [
      ["+71%", "course completion"],
      ["1.8×", "longer sessions"],
      ["120k", "active learners"],
    ],
  },
  {
    id: "healthtech",
    name: "HealthTech",
    accent: "bg-raynx-blue",
    type: "Mobile app",
    title: "A smarter way to book care",
    image: { src: "/hero/orders.png", alt: "Order management dashboard" },
    quote:
      "“They turned three separate apps into one calm experience. Our patients noticed in the first week.”",
    client: "David Chen",
    role: "CTO, CareSync",
    avatar: "/clients/david-chen.png",
    avatarBg: "bg-[#eaf0ff]",
    metrics: [
      ["+38%", "more bookings"],
      ["2.1×", "faster check-in"],
      ["4.8", "app store rating"],
    ],
  },
]

// Figma "Case Studies", node 224:917; the other tabs are nodes 212:649,
// 212:705 and 212:761.
export function CaseStudies() {
  return (
    <section aria-labelledby="cases-title" className="bg-white">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-5 py-16 lg:gap-16 lg:py-[120px]">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col items-start gap-4">
            <SectionBadge>Case studies</SectionBadge>
            <RevealHeading
              id="cases-title"
              className="font-display text-[length:clamp(2rem,3.9vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] xl:leading-[60px]"
            >
              <RevealWords text="Real results," />{" "}
              <RevealWords text="every industry." gradient />
            </RevealHeading>
          </div>
          <Reveal className="flex">
            <CtaButton href="/work" variant="secondary">
              View all case studies
            </CtaButton>
          </Reveal>
        </div>

        <Reveal y={40} duration={0.9}>
          <Tabs.Root
            defaultValue={CASES[0].id}
            className="flex flex-col gap-8 lg:gap-12"
          >
            <Tabs.List
              activateOnFocus
              aria-label="Industries"
              className="grid grid-cols-2 border-l border-raynx-line lg:grid-cols-4"
            >
              {CASES.map((item, index) => (
                <Tabs.Tab
                  key={item.id}
                  value={item.id}
                  className="group relative flex min-w-0 flex-col items-start gap-3.5 border-y border-r border-raynx-line bg-white p-4 text-left text-raynx-faint transition-colors hover:text-raynx-black focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-raynx-blue sm:p-6 data-active:text-raynx-black"
                >
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={cn("size-2", item.accent)}
                    />
                    <span
                      aria-hidden="true"
                      className="text-[13px] leading-[17px] font-medium text-raynx-muted"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="font-display text-[22px] leading-[34px] font-medium tracking-[-0.02em] sm:text-[28px]">
                    {item.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute -right-px -bottom-px left-0 h-0.5 bg-raynx-black opacity-0 group-data-active:opacity-100"
                  />
                </Tabs.Tab>
              ))}
            </Tabs.List>

            {CASES.map((item, index) => {
              // Only the SaaS frame uses the boxed-arrow button.
              const ReadButton = index === 0 ? CtaButton : ArrowButton
              return (
                <Tabs.Panel
                  key={item.id}
                  value={item.id}
                  className="grid animate-in grid-cols-1 gap-8 duration-300 fade-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-raynx-blue motion-reduce:animate-none lg:grid-cols-[620fr_516fr] lg:gap-10 xl:gap-16"
                >
                  <div className="relative aspect-[620/560] lg:aspect-auto lg:min-h-[560px]">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(min-width: 1240px) 620px, (min-width: 1024px) 55vw, 100vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col items-start justify-between gap-8">
                    <div className="flex flex-col items-start gap-4">
                      <p className="flex items-center gap-2.5 text-sm leading-[18px]">
                        <span
                          aria-hidden="true"
                          className={cn("size-2", item.accent)}
                        />
                        <span className="font-medium">{item.name}</span>
                        <span
                          aria-hidden="true"
                          className="h-3 w-px bg-[#ccc]"
                        />
                        <span className="text-raynx-muted">{item.type}</span>
                      </p>
                      <h3 className="font-display text-[32px] leading-[1.08] font-medium tracking-[-0.02em] xl:text-[40px]">
                        {item.title}
                      </h3>
                    </div>

                    <figure className="flex w-full flex-col gap-5 border-l-2 border-raynx-black pl-6">
                      <blockquote className="font-display text-[21px] leading-[1.3] font-medium tracking-[-0.02em] xl:text-[26px]">
                        {item.quote}
                      </blockquote>
                      <figcaption className="flex items-center gap-3.5">
                        <span
                          className={cn(
                            "relative size-11 shrink-0",
                            item.avatarBg
                          )}
                        >
                          <Image
                            src={item.avatar}
                            alt=""
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </span>
                        <span className="flex flex-col gap-[3px]">
                          <span className="text-[15px] leading-5 font-medium">
                            {item.client}
                          </span>
                          <span className="text-[13px] leading-[17px] text-raynx-muted">
                            {item.role}
                          </span>
                        </span>
                      </figcaption>
                    </figure>

                    <ul className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
                      {item.metrics.map(([value, label]) => (
                        <li
                          key={label}
                          className="flex min-w-0 flex-col gap-1 bg-raynx-canvas p-4 xl:p-5"
                        >
                          <span className="font-display text-[32px] leading-none font-medium tracking-[-0.03em]">
                            {value}
                          </span>
                          <span className="text-sm leading-[18px] text-raynx-muted">
                            {label}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <ReadButton href="/work">Read case study</ReadButton>
                  </div>
                </Tabs.Panel>
              )
            })}
          </Tabs.Root>
        </Reveal>
      </div>
    </section>
  )
}
