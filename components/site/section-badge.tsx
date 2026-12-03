"use client"

import { motion } from "motion/react"

import { cn } from "@/lib/utils"

const EXPO_OUT = [0.16, 1, 0.3, 1] as const
// Width of the closed box: just the dot and its padding.
const CLOSED = "inset(0% calc(100% - 30px) 0% 0%)"
// Shows the resting state outright without motion or without scripts.
const NO_INTRO =
  "motion-reduce:transform-none! motion-reduce:opacity-100! motion-reduce:filter-none! motion-reduce:[clip-path:none]! [@media(scripting:none)]:transform-none! [@media(scripting:none)]:opacity-100! [@media(scripting:none)]:filter-none! [@media(scripting:none)]:[clip-path:none]!"

// The box appears closed, then unrolls to the right of the dot.
const BOX = {
  hidden: { opacity: 0, clipPath: CLOSED },
  shown: {
    opacity: 1,
    // Same `calc` shape as the closed state, so the two interpolate.
    clipPath: "inset(0% calc(0% - 0px) 0% 0%)",
    transitionEnd: { clipPath: "none" },
    transition: {
      opacity: { duration: 0.2 },
      clipPath: { duration: 0.7, delay: 0.35, ease: EXPO_OUT },
    },
  },
}
// The gradient square spins in oversized and settles into the dot.
const DOT = {
  hidden: { scale: 0, rotate: -270 },
  shown: {
    scale: [0, 3, 1],
    rotate: [-270, -90, 0],
    transition: {
      duration: 0.8,
      times: [0, 0.45, 1],
      ease: "easeInOut" as const,
    },
  },
}
// Letters rise into the opening box, one after another.
const LETTER = {
  hidden: { opacity: 0, y: "100%", filter: "blur(4px)" },
  shown: (i: number) => ({
    opacity: 1,
    y: "0%",
    filter: "blur(0px)",
    transitionEnd: { filter: "none" },
    transition: { duration: 0.5, delay: 0.4 + i * 0.022, ease: EXPO_OUT },
  }),
}

// Figma "Badge", node 98:2: gradient dot plus uppercase label.
export function SectionBadge({
  className,
  children,
}: {
  className?: string
  children: string
}) {
  return (
    <motion.p
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={BOX}
      className={cn(
        "flex items-center gap-2 border border-raynx-line bg-white px-3 py-[7px] text-xs leading-4 font-medium tracking-[0.72px] whitespace-nowrap uppercase",
        NO_INTRO,
        className
      )}
    >
      <motion.span
        aria-hidden="true"
        variants={DOT}
        className={cn("size-1.5 bg-raynx-gradient", NO_INTRO)}
      />
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="flex overflow-clip">
        {Array.from(children).map((letter, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={LETTER}
            className={cn("inline-block whitespace-pre", NO_INTRO)}
          >
            {letter}
          </motion.span>
        ))}
      </span>
    </motion.p>
  )
}
