"use client"

import { animate, useInView, useReducedMotion } from "motion/react"
import { Fragment, useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

// Heading text rises out of a mask, as on iboxlab.com: "word" staggers every
// word on load (their hero), "line" moves each rendered line together when the
// heading scrolls into view (their section titles). "ghost" is Figma's
// "Recent builds" heading (node 378:4911): the words wait in faint grey and fill
// in one by one, in place.
const TIMING = {
  word: { duration: 0.9, delay: 0.15, stagger: 0.045 },
  line: { duration: 1.1, delay: 0, stagger: 0.09 },
  ghost: { duration: 0.5, delay: 0.1, stagger: 0.18 },
}
const EXPO_OUT = [0.16, 1, 0.3, 1] as const
// Far enough to clear the mask's padding.
const HIDDEN = "120%"

const getWords = (root: Element) =>
  Array.from(root.querySelectorAll<HTMLElement>("[data-word]"))

// Every word paints its own slice of one gradient spanning its group.
function alignGradients(root: Element) {
  for (const group of root.querySelectorAll("[data-gradient]")) {
    const words = getWords(group)
    const left = Math.min(...words.map((w) => w.offsetLeft))
    const right = Math.max(...words.map((w) => w.offsetLeft + w.offsetWidth))
    for (const word of words) {
      word.style.backgroundSize = `${right - left}px 100%`
      word.style.backgroundPosition = `${left - word.offsetLeft}px 0`
      word.style.backgroundRepeat = "no-repeat"
    }
  }
}

export function RevealHeading({
  as: Tag = "h2",
  by = "line",
  ...props
}: React.ComponentProps<"h2"> & {
  as?: "h1" | "h2"
  by?: keyof typeof TIMING
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const align = () => alignGradients(el)
    const observer = new ResizeObserver(align)
    observer.observe(el)
    document.fonts.ready.then(align)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || !inView || reduceMotion) return
    const words = getWords(el)
    const tops = words.map((word) => word.parentElement!.offsetTop)
    const lines = [...new Set(tops)].sort((a, b) => a - b)
    const { duration, delay, stagger } = TIMING[by]
    const running = words.map((word, i) =>
      animate(
        word,
        by === "ghost" ? { opacity: [0, 1] } : { y: [HIDDEN, "0%"] },
        {
          duration,
          delay: delay + stagger * (by === "line" ? lines.indexOf(tops[i]) : i),
          ease: EXPO_OUT,
        }
      )
    )
    return () => running.forEach((animation) => animation.stop())
  }, [by, inView, reduceMotion])

  return <Tag ref={ref} {...props} />
}

export function RevealWords({
  text,
  gradient = false,
  ghost = false,
  className,
}: {
  text: string
  gradient?: boolean
  /** For a heading with `by="ghost"`. */
  ghost?: boolean
  className?: string
}) {
  return (
    <span data-gradient={gradient || undefined} className={className}>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          {ghost ? (
            // Stacked in one grid cell, which unlike `relative` leaves the
            // offsets that align the gradient alone.
            <span className="inline-grid align-top">
              <span
                aria-hidden="true"
                className="text-raynx-black/12 [grid-area:1/1]"
              >
                {word}
              </span>
              <span
                data-word
                style={{ opacity: 0 }}
                className={cn(
                  "[grid-area:1/1] motion-reduce:opacity-100! [@media(scripting:none)]:opacity-100!",
                  gradient && "bg-raynx-gradient bg-clip-text text-transparent"
                )}
              >
                {word}
              </span>
            </span>
          ) : (
            <span className="-mx-[0.1em] -my-[0.15em] inline-block overflow-clip px-[0.1em] py-[0.15em] align-top">
              <span
                data-word
                style={{ transform: `translateY(${HIDDEN})` }}
                className={cn(
                  "inline-block motion-reduce:transform-none! [@media(scripting:none)]:transform-none!",
                  gradient &&
                    "-mx-[0.03em] bg-raynx-gradient bg-clip-text px-[0.03em] text-transparent"
                )}
              >
                {word}
              </span>
            </span>
          )}
        </Fragment>
      ))}
    </span>
  )
}
