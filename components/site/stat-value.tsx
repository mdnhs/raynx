"use client"

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useInView,
  useTransform,
} from "motion/react"
import { useEffect, useRef } from "react"

const EXPO_OUT = [0.16, 1, 0.3, 1] as const
const TIMING = { duration: 2, delay: 0.2, ease: EXPO_OUT }

const NUMBER = /\d(?:[\d,]*\d)?(?:\.\d+)?/g

// Every number in the text at `progress` (0 to 1) of its value, written the way
// the original is: "2–12 wks", "$3,000" and "4.9/5" all count.
function at(value: string, progress: number) {
  return value.replace(NUMBER, (number) => {
    const target = Number(number.replaceAll(",", ""))
    const decimals = number.split(".")[1]?.length ?? 0
    return (target * progress).toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: number.includes(","),
    })
  })
}

// The figure counts up from zero while it rises out of a blur, once `play` turns
// on. Nothing is masked, so no digit is ever sliced.
export function StatValue({ value, play }: { value: string; play: boolean }) {
  const reduceMotion = useReducedMotion()
  const progress = useMotionValue(1)
  const text = useTransform(progress, (p) => at(value, p))
  const running = play && !reduceMotion

  useEffect(() => {
    if (!running) return
    const controls = animate(progress, [0, 1], TIMING)
    return () => controls.stop()
  }, [running, progress])

  return (
    <>
      <span className="sr-only">{value}</span>
      <motion.span
        aria-hidden="true"
        className="inline-block"
        animate={
          running
            ? {
                y: ["0.3em", "0em"],
                filter: ["blur(10px)", "blur(0px)"],
                transitionEnd: { filter: "none" },
              }
            : undefined
        }
        transition={{ ...TIMING, duration: 1 }}
      >
        {text}
      </motion.span>
    </>
  )
}

// A StatValue that starts by itself when it scrolls into view.
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })

  return (
    <span ref={ref} className="tabular-nums">
      <StatValue value={value} play={inView} />
    </span>
  )
}
