"use client"

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react"
import { useEffect } from "react"

const EXPO_OUT = [0.16, 1, 0.3, 1] as const
const TIMING = { duration: 2, delay: 0.2, ease: EXPO_OUT }

// The figure counts up from zero while it rises out of a blur, once `play` turns
// on. Nothing is masked, so no digit is ever sliced.
export function StatValue({ value, play }: { value: string; play: boolean }) {
  const [, prefix, digits, suffix] = /^(\D*)([\d.]+)(.*)$/.exec(value)!
  const target = Number(digits)
  const decimals = digits.split(".")[1]?.length ?? 0
  const reduceMotion = useReducedMotion()
  const count = useMotionValue(target)
  const text = useTransform(
    count,
    (n) => `${prefix}${n.toFixed(decimals)}${suffix}`
  )
  const running = play && !reduceMotion

  useEffect(() => {
    if (!running) return
    const controls = animate(count, [0, target], TIMING)
    return () => controls.stop()
  }, [running, count, target])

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
