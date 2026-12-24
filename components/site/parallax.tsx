"use client"

import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"

import { cn } from "@/lib/utils"

// A frame whose picture moves more slowly than the page. The picture is drawn a
// little larger than the frame, so no edge ever shows.
export function Parallax({
  className,
  children,
}: {
  /** Size and position of the frame. */
  className?: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"])

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        style={{ y, scale: 1.14 }}
        className="absolute inset-0 motion-reduce:transform-none!"
      >
        {children}
      </motion.div>
    </div>
  )
}
