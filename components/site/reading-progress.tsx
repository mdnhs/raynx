"use client"

import { motion, useScroll } from "motion/react"

// How far down the page the reader is, as a line along the top of the window.
export function ReadingProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-raynx-gradient"
    />
  )
}
