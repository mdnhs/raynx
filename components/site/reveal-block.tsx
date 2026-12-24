"use client"

import { animate } from "motion/react"
import { useEffect, useRef, type RefObject } from "react"

// Body copy, cards and lists fade up into place, as on iboxlab.com. Elements are
// hidden by the `[data-reveal]` rules in globals.css until they are animated.
type RevealOptions = {
  /** Reveal the direct children one after another instead of the element. */
  stagger?: boolean
  y?: number | string
  delay?: number
  duration?: number
  /** Bottom margin of the viewport that triggers the reveal. */
  margin?: string
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const
const STAGGER = 0.08

export function useReveal(
  ref: RefObject<HTMLElement | null>,
  {
    stagger = false,
    y = stagger ? 40 : 24,
    delay = 0,
    duration = stagger ? 0.9 : 0.8,
    margin = "-10%",
  }: RevealOptions = {}
) {
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const targets = (stagger ? Array.from(el.children) : [el]) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        // Whatever arrives together is staggered in document order.
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            const target = entry.target as HTMLElement
            observer.unobserve(target)
            target.style.opacity = "0"
            target.dataset.shown = ""
            animate(
              target,
              { opacity: [0, 1], y: [y, 0] },
              { duration, delay: delay + i * STAGGER, ease: EXPO_OUT }
            ).then(() => {
              // Hand the element back to its own styles.
              target.style.opacity = ""
              target.style.transform = ""
            })
          })
      },
      { rootMargin: `0px 0px ${margin} 0px` }
    )

    for (const target of targets) {
      if (!("shown" in target.dataset)) observer.observe(target)
    }
    return () => observer.disconnect()
  }, [ref, stagger, y, delay, duration, margin])
}

export function Reveal({
  as = "div",
  stagger,
  y,
  delay,
  duration,
  margin,
  ...props
}: RevealOptions &
  React.HTMLAttributes<HTMLElement> & {
    as?: "div" | "p" | "ul" | "ol" | "article"
  }) {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref, { stagger, y, delay, duration, margin })
  const Tag = as as "div"
  return (
    <Tag
      ref={ref as RefObject<HTMLDivElement>}
      data-reveal={stagger ? "children" : "self"}
      {...props}
    />
  )
}
