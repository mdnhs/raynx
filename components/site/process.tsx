"use client"

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
} from "motion/react"
import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"

import { CtaButton } from "@/components/site/cta-button"
import { Reveal, useReveal } from "@/components/site/reveal-block"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"
import { cn } from "@/lib/utils"

const steps = [
  {
    title: "Discovery & research",
    art: "search",
    tint: "bg-[#ecf0ff]",
    text: "We start by understanding your business, goals, target audience, and competitors to build a clear project foundation.",
    tags: [
      "Video meeting",
      "Brief",
      "Business goals",
      "Audience",
      "Market analysis",
    ],
  },
  {
    title: "Strategy",
    art: "compass",
    tint: "bg-[#fff1e8]",
    text: "We map out the sitemap, user flows, and wireframe structure before a single design element is created.",
    tags: ["Sitemap", "User flow", "User journey", "Persona", "Wireframe"],
  },
  {
    title: "UI/UX design",
    art: "pen",
    tint: "bg-[#f3edff]",
    text: "We design the full UI in Figma with components, typography, color system, and an interactive prototype.",
    tags: [
      "Design system",
      "Styleguide",
      "Figma screens",
      "Prototype",
      "Usability test",
    ],
  },
  {
    title: "Development & launch",
    art: "rocket",
    tint: "bg-[#fdecf5]",
    text: "We build, test and ship — then monitor performance and iterate so the product keeps improving after launch.",
    tags: ["Frontend", "Backend", "QA testing", "Launch", "Support"],
  },
]

// Distance from a card's top to the middle of its title row, where its rail
// node sits (1px border + 12 + 200 illustration + 20 gap + 12 + half of 40).
const NODE_CENTER = 265

export function Process() {
  const list = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const progress = useMotionValue(NODE_CENTER)
  const { scrollY } = useScroll()
  useReveal(list, { stagger: true })

  // The rail fills down to the middle of the viewport, never above the first
  // node (the state drawn in Figma) or below the last one.
  const update = useCallback(() => {
    const el = list.current
    if (!el) return
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"))
    const nodes = cards.map((card) => card.offsetTop + NODE_CENTER)
    const tip = Math.min(
      Math.max(
        window.innerHeight / 2 - el.getBoundingClientRect().top,
        nodes[0]
      ),
      nodes[nodes.length - 1]
    )
    progress.set(tip)
    setActive(nodes.findLastIndex((node) => node <= tip + 1))
  }, [progress])

  useMotionValueEvent(scrollY, "change", update)

  useEffect(() => {
    const observer = new ResizeObserver(update)
    if (list.current) observer.observe(list.current)
    window.addEventListener("resize", update)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", update)
    }
  }, [update])

  return (
    <section aria-labelledby="process-title" className="bg-white">
      <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-5 py-16 lg:grid-cols-[minmax(0,520fr)_minmax(0,584fr)] lg:gap-20 lg:py-[120px] xl:gap-24">
        <div className="flex flex-col items-start gap-8 lg:sticky lg:top-[120px] lg:self-start">
          <div className="flex flex-col items-start gap-4">
            <SectionBadge>How we work</SectionBadge>
            <RevealHeading
              id="process-title"
              className="font-display text-[length:clamp(2rem,3.9vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] xl:leading-[60px]"
            >
              <RevealWords text="Our step-by-step" className="block" />
              <RevealWords
                text="approach that works."
                gradient
                className="block w-fit"
              />
            </RevealHeading>
          </div>
          <Reveal
            as="p"
            delay={0.15}
            className="text-[17px] leading-[26px] text-raynx-muted"
          >
            Every project moves through a structured process that ensures
            clarity, smooth collaboration, and a final product that truly works.
          </Reveal>
          <Reveal className="flex" delay={0.25}>
            <CtaButton href="/contact">Start your project</CtaButton>
          </Reveal>
        </div>

        <ol
          ref={list}
          data-reveal="children"
          className="relative flex flex-col gap-4"
        >
          <li
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-12 hidden w-3 lg:block"
          >
            <span className="absolute inset-y-0 left-[5.5px] w-px bg-[#e4e4e4]" />
            <motion.span
              style={{ height: progress }}
              className="absolute top-0 left-[5.5px] w-px bg-linear-to-b from-raynx-blue/0 to-raynx-blue"
            />
          </li>

          {steps.map((step, i) => (
            <li
              key={step.title}
              data-step
              aria-current={i === active ? "step" : undefined}
              className={cn(
                "relative flex flex-col gap-5 border bg-white px-3 pt-3 pb-8 transition-[border-color,box-shadow] duration-300 motion-reduce:transition-none",
                i === active
                  ? "border-raynx-blue shadow-[0_12px_32px_-12px_rgba(11,11,11,0.06),0_1px_2px_rgba(11,11,11,0.04)]"
                  : "border-raynx-line"
              )}
            >
              {/* Rail node */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-[258px] -left-[49px] hidden size-3 border transition-colors duration-300 motion-reduce:transition-none lg:block",
                  i <= active
                    ? "border-raynx-blue bg-raynx-blue"
                    : "border-raynx-line bg-white"
                )}
              />
              {/* Accent bar */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -inset-y-px -left-px w-1 bg-raynx-blue transition-opacity duration-300 motion-reduce:transition-none",
                  i !== active && "opacity-0"
                )}
              />
              <div
                className={cn(
                  "flex h-[200px] items-center justify-center",
                  step.tint
                )}
              >
                <Image
                  src={`/process/${step.art}.svg`}
                  alt=""
                  width={96}
                  height={96}
                />
              </div>
              <div className="flex flex-col gap-3 px-2 pt-3 sm:px-5">
                <div className="flex items-center gap-3.5">
                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center",
                      step.tint
                    )}
                  >
                    <Image
                      src={`/process/icon-${step.art}.svg`}
                      alt=""
                      width={20}
                      height={20}
                    />
                  </span>
                  <h3 className="font-display text-xl leading-[normal] font-medium tracking-[-0.02em] sm:text-2xl">
                    {step.title}
                  </h3>
                </div>
                <p className="text-[15px] leading-[1.6] text-raynx-muted">
                  {step.text}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {step.tags.map((tag) => (
                    <li
                      key={tag}
                      className="bg-[#f4f4f4] px-3 py-[7px] text-[13px] leading-[17px] font-medium"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
