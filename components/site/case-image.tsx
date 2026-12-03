"use client"

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

import { cn } from "@/lib/utils"

type Picture = { src: string; alt: string }

const SWEEP = [0.77, 0, 0.18, 1] as const
const EXPO_OUT = [0.16, 1, 0.3, 1] as const

// A slanted edge crossing the picture from the side the tabs moved towards.
const wipe = (direction: number, delay: number) => ({
  hidden: {
    clipPath:
      direction > 0
        ? "polygon(125% 0%, 125% 0%, 125% 100%, 150% 100%)"
        : "polygon(-25% 0%, -25% 0%, -50% 100%, -25% 100%)",
  },
  shown: {
    clipPath:
      direction > 0
        ? "polygon(-25% 0%, 125% 0%, 125% 100%, 0% 100%)"
        : "polygon(-25% 0%, 125% 0%, 100% 100%, -25% 100%)",
    transition: { duration: 1.1, delay, ease: SWEEP },
  },
})

const SIZES = "(min-width: 1240px) 620px, (min-width: 1024px) 55vw, 100vw"
const FOLLOW = { stiffness: 220, damping: 26, mass: 0.6 }
const DRIFT = 16

// The new picture slides in over the old one behind a leading edge in the
// industry's colour. Under the mouse it leans away from the cursor, which turns
// into a "View case" tag.
export function CaseImage({
  image,
  previous,
  accent,
  direction,
  play,
}: {
  image: Picture
  previous?: Picture
  accent: string
  direction: number
  play: boolean
}) {
  const reduceMotion = useReducedMotion()
  const [hovered, setHovered] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  // 0–1 across the picture.
  const u = useMotionValue(0.5)
  const v = useMotionValue(0.5)
  const tagX = useSpring(x, FOLLOW)
  const tagY = useSpring(y, FOLLOW)
  const leanX = useSpring(useTransform(u, [0, 1], [DRIFT, -DRIFT]), FOLLOW)
  const leanY = useSpring(useTransform(v, [0, 1], [DRIFT, -DRIFT]), FOLLOW)

  const track = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion) return false
    const box = event.currentTarget.getBoundingClientRect()
    x.set(event.clientX - box.left)
    y.set(event.clientY - box.top)
    u.set((event.clientX - box.left) / box.width)
    v.set((event.clientY - box.top) / box.height)
    return true
  }

  return (
    <Link
      href="/work"
      // The button beside it is the link for keyboard and screen readers.
      tabIndex={-1}
      onPointerEnter={(event) => {
        if (!track(event)) return
        // The tag appears at the cursor rather than flying in from a corner.
        tagX.jump(x.get())
        tagY.jump(y.get())
        setHovered(true)
      }}
      onPointerMove={track}
      onPointerLeave={() => {
        setHovered(false)
        u.set(0.5)
        v.set(0.5)
      }}
      className={cn(
        "relative isolate block aspect-[620/560] overflow-hidden bg-raynx-canvas lg:aspect-auto lg:min-h-[560px]",
        hovered && "cursor-none"
      )}
    >
      <motion.span
        className="absolute inset-0 block"
        style={{ x: leanX, y: leanY }}
        animate={{ scale: hovered ? 1.09 : 1 }}
        transition={{ duration: 0.8, ease: EXPO_OUT }}
      >
        {play && previous && (
          // The outgoing picture backs away as it is covered.
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 block"
            variants={{
              hidden: { x: "0%", scale: 1, filter: "brightness(1)" },
              shown: {
                x: `${-8 * direction}%`,
                // Enough growth that the shift never uncovers an edge.
                scale: 1.18,
                filter: "brightness(0.55)",
                transition: { duration: 1.2, ease: SWEEP },
              },
            }}
          >
            <Image
              src={previous.src}
              alt=""
              fill
              sizes={SIZES}
              loading="eager"
              className="object-cover"
            />
          </motion.span>
        )}
        {play && (
          <motion.span
            aria-hidden="true"
            variants={wipe(direction, 0)}
            className={cn("absolute inset-0 block", accent)}
          />
        )}
        <motion.span
          variants={play ? wipe(direction, 0.13) : undefined}
          className="absolute inset-0 block overflow-hidden"
        >
          <motion.span
            className="absolute inset-0 block"
            variants={{
              hidden: { x: `${18 * direction}%`, scale: 1.3 },
              shown: {
                x: "0%",
                scale: 1,
                transition: { duration: 1.6, delay: 0.1, ease: EXPO_OUT },
              },
            }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={SIZES}
              className="object-cover"
            />
          </motion.span>
        </motion.span>
      </motion.span>

      <motion.span
        aria-hidden="true"
        style={{ x: tagX, y: tagY }}
        className="pointer-events-none absolute top-0 left-0 z-10 motion-reduce:hidden"
      >
        <motion.span
          initial={false}
          animate={{
            scale: hovered ? 1 : 0,
            rotate: hovered ? 0 : -25,
            opacity: hovered ? 1 : 0,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="absolute flex -translate-1/2 items-center gap-3 bg-white py-1.5 pr-1.5 pl-4 text-[15px] font-medium whitespace-nowrap text-raynx-black shadow-[0_12px_32px_-12px_rgba(11,11,11,0.35)]"
        >
          View case
          <span className="flex size-9 items-center justify-center bg-raynx-black">
            <Image
              src="/icons/arrow-up-right-white.svg"
              alt=""
              width={18}
              height={18}
              className="-rotate-45"
            />
          </span>
        </motion.span>
      </motion.span>
    </Link>
  )
}
