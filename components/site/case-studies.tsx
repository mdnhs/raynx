"use client"

import { Tabs } from "@base-ui/react/tabs"
import { motion, useInView, useReducedMotion } from "motion/react"
import Image from "next/image"
import { Fragment, useRef, useState } from "react"

import { Reveal } from "@/components/site/reveal-block"
import { CaseImage } from "@/components/site/case-image"
import { ArrowButton, CtaButton } from "@/components/site/cta-button"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"
import { StatValue } from "@/components/site/stat-value"
import {
  useAutoplay,
  VideoChip,
  VideoPlayerBar,
} from "@/components/site/video-player"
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

const EXPO_OUT = [0.16, 1, 0.3, 1] as const

// A tab change tells its story in order: the picture is replaced while the
// words arrive one after another. Variant names flow down to the children.
const STORY = {
  shown: { transition: { delayChildren: 0.12, staggerChildren: 0.09 } },
}
const RISE = {
  hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transitionEnd: { filter: "none" },
    transition: { duration: 0.9, ease: EXPO_OUT },
  },
}
const TITLE = { shown: { transition: { staggerChildren: 0.06 } } }
const WORD = {
  hidden: { y: "120%", rotate: 8 },
  shown: { y: "0%", rotate: 0, transition: { duration: 1, ease: EXPO_OUT } },
}
// The quote lights up word by word, at about the pace it is read.
const QUOTE = {
  shown: { transition: { delayChildren: 0.15, staggerChildren: 0.035 } },
}
const SPOKEN = {
  hidden: { opacity: 0.12 },
  shown: { opacity: 1, transition: { duration: 0.5 } },
}
const RULE = {
  hidden: { scaleY: 0 },
  shown: { scaleY: 1, transition: { duration: 1.1, ease: EXPO_OUT } },
}
const FACE = {
  hidden: { scale: 0, rotate: -90 },
  shown: {
    scale: 1,
    rotate: 0,
    transition: { type: "spring" as const, stiffness: 220, damping: 18 },
  },
}
const FIGURES = { shown: { transition: { staggerChildren: 0.11 } } }
const FIGURE = {
  hidden: { opacity: 0, y: 40, clipPath: "inset(100% 0% 0% 0%)" },
  shown: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0% 0% 0% 0%)",
    transitionEnd: { clipPath: "none" },
    transition: { duration: 0.9, ease: EXPO_OUT },
  },
}

function CasePanel({
  item,
  previous,
  direction,
  boxedButton,
  play,
}: {
  item: (typeof CASES)[number]
  previous?: (typeof CASES)[number]
  direction: number
  boxedButton: boolean
  play: boolean
}) {
  // Only the SaaS frame uses the boxed-arrow button.
  const ReadButton = boxedButton ? CtaButton : ArrowButton
  const [playing, setPaused] = useAutoplay()
  return (
    <motion.div
      initial={play ? "hidden" : false}
      animate="shown"
      // The panel's grid lays out the picture and the words directly.
      className="contents"
    >
      <div className="relative grid min-w-0">
        <CaseImage
          image={item.image}
          previous={previous?.image}
          accent={item.accent}
          direction={direction}
          play={play}
        />
        <VideoChip className="pointer-events-none absolute top-5 left-5">
          6 sec trailer
        </VideoChip>
        <VideoPlayerBar
          duration={6}
          playing={playing}
          onToggle={() => setPaused(playing)}
          className="absolute inset-x-5 bottom-5"
        />
      </div>

      <motion.div
        variants={STORY}
        className="flex min-w-0 flex-col items-start justify-between gap-8"
      >
        <div className="flex flex-col items-start gap-4">
          <motion.p
            variants={RISE}
            className="flex items-center gap-2.5 text-sm leading-[18px]"
          >
            <span aria-hidden="true" className={cn("size-2", item.accent)} />
            <span className="font-medium">{item.name}</span>
            <span aria-hidden="true" className="h-3 w-px bg-[#ccc]" />
            <span className="text-raynx-muted">{item.type}</span>
          </motion.p>
          <motion.h3
            variants={TITLE}
            className="font-display text-[32px] leading-[1.08] font-medium tracking-[-0.02em] xl:text-[40px]"
          >
            {item.title.split(" ").map((word, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span className="-mx-[0.1em] -my-[0.15em] inline-block overflow-clip px-[0.1em] py-[0.15em] align-top">
                  <motion.span variants={WORD} className="inline-block">
                    {word}
                  </motion.span>
                </span>
              </Fragment>
            ))}
          </motion.h3>
        </div>

        <motion.figure
          variants={QUOTE}
          className="relative flex w-full flex-col gap-5 border-l-2 border-transparent pl-6"
        >
          <motion.span
            aria-hidden="true"
            variants={RULE}
            className="absolute inset-y-0 -left-0.5 w-0.5 origin-top bg-raynx-black"
          />
          <blockquote className="font-display text-[21px] leading-[1.3] font-medium tracking-[-0.02em] xl:text-[26px]">
            {item.quote.split(" ").map((word, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <motion.span variants={SPOKEN}>{word}</motion.span>
              </Fragment>
            ))}
          </blockquote>
          <figcaption className="flex items-center gap-3.5">
            <motion.span
              variants={FACE}
              className={cn("relative size-11 shrink-0", item.avatarBg)}
            >
              <Image
                src={item.avatar}
                alt=""
                fill
                sizes="44px"
                className="object-cover"
              />
            </motion.span>
            <span className="flex flex-col gap-[3px]">
              <span className="text-[15px] leading-5 font-medium">
                {item.client}
              </span>
              <span className="text-[13px] leading-[17px] text-raynx-muted">
                {item.role}
              </span>
            </span>
          </figcaption>
        </motion.figure>

        <motion.ul
          variants={FIGURES}
          className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {item.metrics.map(([value, label]) => (
            <motion.li
              variants={FIGURE}
              key={label}
              className="flex min-w-0 flex-col gap-1 bg-raynx-canvas p-4 xl:p-5"
            >
              <span className="font-display text-[32px] leading-none font-medium tracking-[-0.03em]">
                <StatValue value={value} play={play} />
              </span>
              <span className="text-sm leading-[18px] text-raynx-muted">
                {label}
              </span>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div variants={RISE}>
          <ReadButton href="/work">Read case study</ReadButton>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

// Figma "Case Studies", node 224:917; the other tabs are nodes 212:649,
// 212:705 and 212:761.
export function CaseStudies() {
  const tabs = useRef<HTMLDivElement>(null)
  const seen = useInView(tabs, { once: true, margin: "0px 0px -10% 0px" })
  const reduceMotion = useReducedMotion()
  const [selected, setSelected] = useState(CASES[0].id)
  const [last, setLast] = useState<string | null>(null)
  const indexOf = (id: string | null) => CASES.findIndex((c) => c.id === id)
  const previous = CASES[indexOf(last)]
  // +1 when the tabs moved forwards, -1 when they moved back.
  const direction = indexOf(selected) < indexOf(last) ? -1 : 1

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
            ref={tabs}
            value={selected}
            onValueChange={(value) => {
              setLast(selected)
              setSelected(value as string)
            }}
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
                  className="group relative isolate flex min-w-0 flex-col items-start gap-3.5 border-y border-r border-raynx-line bg-white p-4 text-left text-raynx-faint transition-colors hover:text-raynx-black focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-raynx-blue sm:p-6 data-active:z-[1] data-active:text-raynx-black"
                >
                  {/* Rises under the pointer on the tabs that are not open. */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-raynx-canvas transition-transform duration-300 ease-out group-hover:scale-y-100 group-data-active:hidden motion-reduce:transition-none"
                  />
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
                  {item.id === selected && (
                    // One bar shared by all tabs, so it glides between them. It
                    // takes the industry's colour on the way, then turns black.
                    <motion.span
                      aria-hidden="true"
                      layoutId="case-indicator"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 190, damping: 26 }
                      }
                      className="absolute -right-px -bottom-px left-0 h-0.5 bg-raynx-black"
                    >
                      {last && !reduceMotion && (
                        <motion.span
                          initial={{ opacity: 1 }}
                          animate={{ opacity: 0 }}
                          transition={{ duration: 0.5, delay: 0.8 }}
                          className={cn("absolute inset-0", item.accent)}
                        />
                      )}
                    </motion.span>
                  )}
                </Tabs.Tab>
              ))}
            </Tabs.List>

            {CASES.map((item, index) => (
              <Tabs.Panel
                key={item.id}
                value={item.id}
                className="grid grid-cols-1 gap-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-raynx-blue lg:grid-cols-[620fr_516fr] lg:gap-10 xl:gap-16"
              >
                {/* Remounts once the section is seen, so the first panel plays too. */}
                <CasePanel
                  key={seen ? "seen" : "waiting"}
                  item={item}
                  previous={previous}
                  direction={direction}
                  boxedButton={index === 0}
                  play={seen && !reduceMotion}
                />
              </Tabs.Panel>
            ))}
          </Tabs.Root>
        </Reveal>
      </div>
    </section>
  )
}
