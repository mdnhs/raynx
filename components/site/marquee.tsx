"use client"

import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "motion/react"
import Image from "next/image"
import { useRef } from "react"

export type Tile = { src: string; alt: string }

// Three copies of the set; the track wraps after exactly one of them, so the
// loop has no seam on screens up to twice the set's width.
const COPIES = [0, 1, 2]
// Time to travel one copy at rest.
const LOOP_SECONDS = 40
// Scroll speed (px/s) that adds one more unit of resting speed.
const SCROLL_PER_SPEEDUP = 250
const MAX_SPEEDUP = 6
const MAX_SKEW = 5
// A thrown row loses speed at this rate (per second) and never exceeds the cap.
const FRICTION = 2.4
const MAX_THROW = 4000
// How tightly the row trails its target (per second): lower is silkier.
const FOLLOW = 14
// Faster than this after a throw (px/s) the row still counts as moving.
const ROLLING = 40

const clamp = (value: number, limit: number) =>
  Math.max(-limit, Math.min(limit, value))

// Drifts on its own, rushes with the scroll (backwards when scrolling up), leans
// into the speed, eases to a stop under the mouse, and can be dragged and thrown.
export function MarqueeRow({
  tiles,
  reverse,
  className,
}: {
  tiles: Tile[]
  reverse?: boolean
  className?: string
}) {
  const row = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const inView = useInView(row)
  const reduceMotion = useReducedMotion()
  const direction = reverse ? 1 : -1

  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), {
    stiffness: 300,
    damping: 50,
  })
  // 1 while drifting, 0 while hovered, sprung so it never jerks.
  const hover = useMotionValue(1)
  const pace = useSpring(hover, { stiffness: 60, damping: 20 })

  const x = useMotionValue(0)
  // Drift, drag and throw all steer `target`; `position` glides after it. Both
  // run on unwrapped, so crossing the loop seam never shows.
  const target = useRef(0)
  const position = useRef(0)
  const grabbed = useRef<number | null>(null)
  const thrown = useRef(0)
  const skewX = useTransform(velocity, (v) =>
    reduceMotion ? 0 : clamp((-direction * v * MAX_SKEW) / 3000, MAX_SKEW)
  )

  useAnimationFrame((_, delta) => {
    if (!track.current || !inView) return
    const copy = track.current.offsetWidth / COPIES.length
    if (!copy) return
    // A long frame (tab switch, slow device) must not make the row leap.
    const seconds = Math.min(delta, 50) / 1000

    if (grabbed.current === null && !reduceMotion) {
      const boost = clamp(velocity.get() / SCROLL_PER_SPEEDUP, MAX_SPEEDUP)
      const drift = direction * (copy / LOOP_SECONDS) * (1 + boost) * pace.get()
      target.current += (drift + thrown.current) * seconds
      thrown.current *= Math.exp(-FRICTION * seconds)
    }
    const follow = reduceMotion ? 1 : 1 - Math.exp(-FOLLOW * seconds)
    position.current += (target.current - position.current) * follow
    x.set(wrap(-copy, 0, position.current))

    // Hover zoom stays off while tiles are sliding past the cursor.
    row.current?.toggleAttribute(
      "data-moving",
      grabbed.current !== null || Math.abs(thrown.current) > ROLLING
    )
  })

  return (
    <motion.div
      ref={row}
      // Vertical swipes still scroll the page.
      className="group/row h-[210px] touch-pan-y select-none lg:h-[315px] pointer-fine:cursor-grab pointer-fine:active:cursor-grabbing"
      onPanStart={(_, info) => {
        // Measured from here, so the pan threshold does not cause a jump.
        grabbed.current = target.current - info.offset.x
        thrown.current = 0
      }}
      onPan={(_, info) => {
        if (grabbed.current !== null) {
          target.current = grabbed.current + info.offset.x
        }
      }}
      onPanEnd={(_, info) => {
        grabbed.current = null
        thrown.current = reduceMotion ? 0 : clamp(info.velocity.x, MAX_THROW)
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") hover.set(0)
      }}
      onPointerLeave={() => hover.set(1)}
    >
      <div className={className}>
        <motion.div
          ref={track}
          style={{ x, skewX }}
          className="flex w-max will-change-transform"
        >
          {COPIES.map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0 || undefined}
              className="flex gap-3 pr-3 lg:gap-5 lg:pr-5"
            >
              {tiles.map((tile) => (
                <li
                  key={tile.src}
                  className="group relative h-[210px] w-[280px] overflow-clip rounded-[20px] lg:h-[315px] lg:w-[420px] lg:rounded-[28px]"
                >
                  <Image
                    src={tile.src}
                    alt={copy > 0 ? "" : tile.alt}
                    fill
                    loading="eager"
                    draggable={false}
                    // Async decoding can blank a tile as it slides into view.
                    decoding="sync"
                    sizes="(min-width: 1024px) 420px, 280px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] group-data-moving/row:scale-100 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </li>
              ))}
            </ul>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}
