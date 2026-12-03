"use client"

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react"
import { useEffect, useRef, useState } from "react"

import { Reveal } from "@/components/site/reveal-block"
import { StatValue } from "@/components/site/stat-value"
import { cn } from "@/lib/utils"

export type Stat = {
  value: string
  label: string
  caption: string
  featured?: boolean
}

const CARD = "flex flex-col justify-between p-6 xl:p-8"

// The part of card `index` under a one-card-wide window standing at `position`.
function clipFor(position: number, index: number) {
  const shift = Math.max(-1, Math.min(1, position - index))
  const left = Math.max(0, shift) * 100
  const right = Math.max(0, -shift) * 100
  return `inset(0% ${right}% 0% ${left}%)`
}

// One dark window slides across the row to whichever card is hovered and returns
// to the featured one afterwards. Every card carries a dark twin of itself that
// shows only under the window, so type flips exactly where the black covers it.
export function StatCards({ stats }: { stats: Stat[] }) {
  const featured = Math.max(
    0,
    stats.findIndex((stat) => stat.featured)
  )
  const [active, setActive] = useState(featured)
  const position = useMotionValue(featured)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const controls = animate(
      position,
      active,
      reduceMotion
        ? { duration: 0 }
        : { type: "spring", stiffness: 220, damping: 30 }
    )
    return () => controls.stop()
  }, [active, position, reduceMotion])

  return (
    <Reveal
      as="ul"
      stagger
      onPointerLeave={() => setActive(featured)}
      className="grid w-full grid-cols-1 border-t border-l border-raynx-line sm:grid-cols-2 lg:grid-cols-4"
    >
      {stats.map((stat, index) => (
        <StatCard
          key={stat.label}
          stat={stat}
          index={index}
          position={position}
          onHover={() => setActive(index)}
        />
      ))}
    </Reveal>
  )
}

function StatCard({
  stat,
  index,
  position,
  onHover,
}: {
  stat: Stat
  index: number
  position: MotionValue<number>
  onHover: () => void
}) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })
  const clipPath = useTransform(position, (value) => clipFor(value, index))
  const body = { stat, index, play: inView }

  return (
    <li
      ref={ref}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") onHover()
      }}
      className={cn(
        CARD,
        "relative h-64 min-w-0 border-r border-b border-raynx-line bg-white text-raynx-black lg:h-[360px]"
      )}
    >
      <CardBody {...body} />
      <motion.div
        aria-hidden="true"
        style={{ clipPath }}
        // Reaches over the grid lines, so none show through the black; the
        // border keeps the twin's type exactly on top of the original's.
        className={cn(
          CARD,
          "absolute -inset-px border border-raynx-black bg-raynx-black text-white"
        )}
      >
        <CardBody {...body} dark />
      </motion.div>
    </li>
  )
}

function CardBody({
  stat,
  index,
  play,
  dark = false,
}: {
  stat: Stat
  index: number
  play: boolean
  dark?: boolean
}) {
  const muted = dark ? "text-raynx-muted-dark" : "text-raynx-muted"
  return (
    <>
      <div className={cn("flex items-center justify-between", muted)}>
        <span aria-hidden="true" className="text-[13px] font-medium">
          /{String(index + 1).padStart(2, "0")}
        </span>
        <span
          className={cn(
            "border px-2.5 py-[5px] text-xs leading-4 font-medium",
            dark
              ? "border-raynx-line-dark text-white"
              : "border-raynx-line text-raynx-black"
          )}
        >
          {stat.label}
        </span>
      </div>
      <div className="flex flex-col gap-3.5">
        <p className="font-display text-[56px] leading-none font-medium tracking-[-0.04em] whitespace-nowrap xl:text-[72px]">
          <StatValue value={stat.value} play={play} />
        </p>
        <p
          className={cn(
            // Two lines are reserved where captions wrap, so values align.
            "text-[15px] leading-[1.4] lg:min-h-[42px] xl:min-h-0",
            muted
          )}
        >
          {stat.caption}
        </p>
      </div>
    </>
  )
}
