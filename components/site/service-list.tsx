"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

import { Reveal } from "@/components/site/reveal-block"
import { cn } from "@/lib/utils"

const SERVICES = [
  {
    title: "UI/UX design",
    slug: "ui-ux-design",
    image: "ui-ux",
    text: "Research-backed product design for web and mobile, from user flows to polished UI.",
  },
  {
    title: "MVP development",
    slug: "mvp-development",
    image: "mvp",
    text: "From validated idea to a production-ready MVP in 8–12 weeks.",
  },
  {
    title: "Website development",
    slug: "website-development",
    image: "website",
    text: "Fast, SEO-ready sites in Webflow, WordPress or custom code.",
  },
  {
    title: "Brand & graphic design",
    slug: "graphic-design",
    image: "brand",
    text: "Identity systems, guidelines, pitch decks and launch assets.",
  },
  {
    title: "Growth marketing",
    slug: "growth-marketing",
    image: "growth",
    text: "Landing pages, CRO and creative that turn traffic into customers.",
  },
]

// The design shows the second row in its hover state.
const RESTING = 1
// One slow curve for everything, so that the row opening and the row closing
// trade height evenly.
const EASE =
  "duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"

// Figma "Service List Row", node 321:4273: the active row tints, indents, turns
// its title blue, shows a thumbnail and fills the arrow box.
export function ServiceList() {
  const [active, setActive] = useState(RESTING)
  // The row the pointer is heading for. It opens after a beat, so that sweeping
  // across the list does not set every row in motion.
  const aimed = useRef(RESTING)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const aim = (row: number, delay: number) => {
    if (aimed.current === row) return
    aimed.current = row
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setActive(row), delay)
  }
  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <Reveal
      as="ul"
      stagger
      onPointerLeave={() => aim(RESTING, 250)}
      className="border-b border-raynx-line"
    >
      {SERVICES.map((service, i) => {
        const on = i === active
        return (
          <li key={service.slug} className="border-t border-raynx-line">
            <Link
              href={
                service.slug === "ui-ux-design"
                  ? `/services/${service.slug}`
                  : "/contact"
              }
              onPointerMove={(event) => {
                if (event.pointerType === "mouse") aim(i, 90)
              }}
              onFocus={() => aim(i, 0)}
              onBlur={() => aim(RESTING, 0)}
              className={cn(
                "flex items-center gap-4 py-6 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-raynx-blue lg:gap-10 lg:py-8",
                EASE,
                on && "lg:bg-[#f7f7f7]"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "w-8 shrink-0 self-start pt-1 text-sm leading-[21px] text-raynx-muted transition-transform lg:w-12 lg:self-auto lg:pt-0",
                  EASE,
                  on && "lg:translate-x-6"
                )}
              >
                /{String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "flex min-w-0 flex-1 flex-col gap-2 transition-transform lg:flex-row lg:items-center lg:gap-10 lg:pr-2",
                  EASE,
                  on && "lg:translate-x-6"
                )}
              >
                <span
                  className={cn(
                    "font-display text-2xl leading-[1.17] font-medium tracking-[-0.03em] transition-colors lg:w-[33%] lg:shrink-0 lg:text-[length:clamp(1.75rem,2.5vw,2.25rem)] xl:w-[400px]",
                    EASE,
                    on && "lg:text-raynx-blue"
                  )}
                >
                  {service.title}
                </span>
                <span className="text-base leading-[25px] text-raynx-muted lg:flex-1">
                  {service.text}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "relative hidden w-[168px] shrink-0 overflow-clip transition-[height,opacity,translate] lg:block",
                  EASE,
                  on ? "h-28 opacity-100 lg:-translate-x-6" : "h-14 opacity-0"
                )}
              >
                {/* A fixed frame, so the picture never sizes to a closed box. */}
                <span className="absolute top-0 left-0 h-28 w-[168px]">
                  <Image
                    src={`/services/${service.image}.png`}
                    alt=""
                    fill
                    sizes="168px"
                    className={cn(
                      "object-cover transition-transform",
                      EASE,
                      !on && "scale-110"
                    )}
                  />
                </span>
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center border border-raynx-line bg-white transition-[color,background-color,border-color,translate] lg:size-14",
                  EASE,
                  on &&
                    "lg:-translate-x-6 lg:border-raynx-blue lg:bg-raynx-blue"
                )}
              >
                <span className="relative size-5">
                  <Image src="/services/arrow.svg" alt="" fill />
                  <Image
                    src="/services/arrow-white.svg"
                    alt=""
                    fill
                    className={cn(
                      "opacity-0 transition-opacity",
                      EASE,
                      on && "lg:opacity-100"
                    )}
                  />
                </span>
              </span>
            </Link>
          </li>
        )
      })}
    </Reveal>
  )
}
