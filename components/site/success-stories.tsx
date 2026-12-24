"use client"

import { useInView, useReducedMotion } from "motion/react"
import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"

import { Reveal } from "@/components/site/reveal-block"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"
import {
  useAutoplay,
  VideoChip,
  VideoPlayerBar,
} from "@/components/site/video-player"
import { cn } from "@/lib/utils"

// `photo` and `avatar` are the cut-out's box in Figma pixels, relative to the
// 380×520 card and the 40×40 avatar.
const stories = [
  {
    name: "Sarah Mitchell",
    role: "Founder, SaaS startup",
    image: "sarah",
    seconds: 45,
    tint: "bg-[#dce5ff]",
    photo: { left: -146, top: 76, width: 681, height: 454 },
    avatar: { left: -56, top: 3, width: 153, height: 102 },
  },
  {
    name: "Daniel Reyes",
    role: "CEO, FinTech",
    image: "daniel",
    seconds: 38,
    tint: "bg-[#ffe2cf]",
    photo: { left: -176, top: 37, width: 740, height: 493 },
    avatar: { left: -62, top: -6, width: 167, height: 111 },
  },
  {
    name: "James Walker",
    role: "COO, HealthTech",
    image: "james",
    seconds: 52,
    tint: "bg-[#e7dcff]",
    photo: { left: -316, top: 71, width: 689, height: 459 },
    avatar: { left: -94, top: 2, width: 155, height: 103 },
  },
  {
    name: "Emily Carter",
    role: "Product Lead, EdTech",
    image: "emily",
    seconds: 41,
    tint: "bg-[#dce5ff]",
    photo: { left: -180, top: 24, width: 759, height: 506 },
    avatar: { left: -63, top: -9, width: 171, height: 114 },
  },
]

const AUTO_ADVANCE_MS = 5000
const DRAG_THRESHOLD = 60

const arrowClass =
  "flex size-[52px] items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-raynx-blue"

export function SuccessStories() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const drag = useRef<{ x: number; left: number } | null>(null)
  const touching = useRef(false)
  const inView = useInView(section, { amount: 0.4 })
  const reduceMotion = useReducedMotion()
  // The card whose player is open, and whether the visitor paused it.
  const [active, setActive] = useState(stories[0].name)
  const [playing, setPaused] = useAutoplay()

  // Scroll positions that put a card on the content's left edge, capped at the
  // end of the track.
  const getStops = () => {
    const el = track.current
    if (!el) return [0]
    const cards = Array.from(el.children) as HTMLElement[]
    const max = el.scrollWidth - el.clientWidth
    return [
      ...new Set(
        cards.map((card) =>
          Math.min(card.offsetLeft - cards[0].offsetLeft, max)
        )
      ),
    ]
  }

  const scrollToStop = useCallback(
    (left: number) =>
      track.current?.scrollTo({
        left,
        behavior: reduceMotion ? "auto" : "smooth",
      }),
    [reduceMotion]
  )

  // Moves one card, wrapping around at either end.
  const step = useCallback(
    (direction: 1 | -1) => {
      const el = track.current
      if (!el) return
      const stops = getStops()
      const next =
        direction === 1
          ? (stops.find((stop) => stop > el.scrollLeft + 2) ?? stops[0])
          : (stops.findLast((stop) => stop < el.scrollLeft - 2) ??
            stops[stops.length - 1])
      scrollToStop(next)
    },
    [scrollToStop]
  )

  useEffect(() => {
    if (!inView || reduceMotion) return
    const timer = setInterval(() => {
      const busy =
        document.hidden ||
        drag.current ||
        touching.current ||
        section.current?.matches(":hover, :has(:focus-visible)")
      if (!busy) step(1)
    }, AUTO_ADVANCE_MS)
    return () => clearInterval(timer)
  }, [inView, reduceMotion, step])

  const endDrag = (event: React.PointerEvent) => {
    const start = drag.current
    const el = track.current
    if (!start || !el) return
    drag.current = null
    const moved = start.x - event.clientX
    const stops = getStops()
    const nearest = stops.reduce((best, stop) =>
      Math.abs(stop - el.scrollLeft) < Math.abs(best - el.scrollLeft)
        ? stop
        : best
    )
    if (moved > DRAG_THRESHOLD) {
      scrollToStop(stops.find((stop) => stop >= el.scrollLeft) ?? nearest)
    } else if (moved < -DRAG_THRESHOLD) {
      scrollToStop(stops.findLast((stop) => stop <= el.scrollLeft) ?? nearest)
    } else {
      scrollToStop(nearest)
    }
  }

  return (
    <section
      ref={section}
      aria-labelledby="stories-title"
      className="flex flex-col gap-10 py-16 lg:gap-16 lg:py-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-end justify-between gap-x-12 gap-y-6 px-5">
        <div className="flex flex-col items-start gap-4">
          <SectionBadge>Client stories</SectionBadge>
          <RevealHeading
            id="stories-title"
            className="font-display text-[length:clamp(2rem,3.9vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] xl:leading-[60px]"
          >
            <RevealWords text="Hear it straight from" className="block" />
            <RevealWords
              text="the founders."
              gradient
              className="block w-fit"
            />
          </RevealHeading>
        </div>
        <Reveal delay={0.15} className="flex gap-2">
          <button
            type="button"
            aria-label="Previous story"
            onClick={() => step(-1)}
            className={cn(arrowClass, "border border-[#d4d4d4] bg-white")}
          >
            <Image src="/icons/arrow-left.svg" alt="" width={18} height={18} />
          </button>
          <button
            type="button"
            aria-label="Next story"
            onClick={() => step(1)}
            className={cn(arrowClass, "bg-raynx-blue")}
          >
            <Image
              src="/icons/arrow-right-white.svg"
              alt=""
              width={18}
              height={18}
            />
          </button>
        </Reveal>
      </div>

      <Reveal y={40} duration={0.9}>
        <ul
          ref={track}
          tabIndex={0}
          aria-label="Client stories"
          onPointerDown={(event) => {
            if (event.pointerType !== "mouse" || event.button !== 0) return
            // Capturing the pointer would swallow clicks on the players.
            if ((event.target as Element).closest("button")) return
            event.currentTarget.setPointerCapture(event.pointerId)
            drag.current = {
              x: event.clientX,
              left: event.currentTarget.scrollLeft,
            }
          }}
          onPointerMove={(event) => {
            if (!drag.current) return
            event.currentTarget.scrollLeft =
              drag.current.left - (event.clientX - drag.current.x)
          }}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onTouchStart={() => (touching.current = true)}
          onTouchEnd={() => (touching.current = false)}
          onTouchCancel={() => (touching.current = false)}
          className="relative -my-3 flex scroll-px-[max(20px,calc((100%-1200px)/2))] [scrollbar-width:none] gap-5 overflow-x-auto px-[max(20px,calc((100%-1200px)/2))] py-3 select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-raynx-blue pointer-coarse:snap-x pointer-coarse:snap-mandatory pointer-fine:cursor-grab pointer-fine:active:cursor-grabbing"
        >
          {stories.map((story) => (
            <li
              key={story.name}
              className={cn(
                "group relative aspect-[380/520] w-[min(380px,calc(100vw-60px))] shrink-0 snap-start overflow-hidden transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_20px_30px_-18px_rgb(11_11_11/0.4)] motion-reduce:translate-none!",
                story.tint
              )}
            >
              <Image
                src={`/stories/${story.image}.webp`}
                alt=""
                width={story.photo.width}
                height={story.photo.height}
                draggable={false}
                className="absolute max-w-none transition-[scale] duration-700 ease-out group-hover:scale-105 motion-reduce:scale-none!"
                style={{
                  left: `${(story.photo.left / 380) * 100}%`,
                  top: `${(story.photo.top / 520) * 100}%`,
                  width: `${(story.photo.width / 380) * 100}%`,
                  height: `${(story.photo.height / 520) * 100}%`,
                }}
              />
              <VideoChip className="absolute top-3 left-3">
                {story.name === active && playing
                  ? "Now playing"
                  : `0:${story.seconds}`}
              </VideoChip>
              {story.name === active ? (
                <VideoPlayerBar
                  duration={story.seconds}
                  playing={playing}
                  onToggle={() => setPaused(playing)}
                  className="absolute inset-x-3 bottom-[88px]"
                />
              ) : (
                <button
                  type="button"
                  aria-label={`Play ${story.name}’s story`}
                  onClick={() => {
                    setActive(story.name)
                    setPaused(false)
                  }}
                  className="absolute top-1/2 left-1/2 flex size-[52px] -translate-1/2 items-center justify-center bg-white transition-[scale,background-color] duration-300 ease-out group-hover:scale-125 hover:bg-[#f0f3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-raynx-blue motion-reduce:scale-none!"
                >
                  <Image
                    src="/icons/play-blue.svg"
                    alt=""
                    width={18}
                    height={18}
                  />
                </button>
              )}
              <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 bg-white p-3.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative size-10 shrink-0 overflow-hidden",
                    story.tint
                  )}
                >
                  <Image
                    src={`/stories/${story.image}.webp`}
                    alt=""
                    width={story.avatar.width}
                    height={story.avatar.height}
                    draggable={false}
                    className="absolute max-w-none"
                    style={story.avatar}
                  />
                </span>
                <div className="flex min-w-0 flex-col gap-[3px] whitespace-nowrap">
                  <p className="truncate text-[15px] leading-5 font-medium">
                    {story.name}
                  </p>
                  <p className="truncate text-[13px] leading-[17px] text-raynx-muted">
                    {story.role}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
