"use client"

import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useTransform,
} from "motion/react"
import Image from "next/image"
import { useRef, useState, useSyncExternalStore } from "react"

import { cn } from "@/lib/utils"

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`

const REDUCE = "(prefers-reduced-motion: reduce)"
const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(REDUCE)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

// Videos autoplay unless motion is reduced, until the visitor chooses. The
// server assumes motion is allowed, so hydration matches.
export function useAutoplay() {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCE).matches,
    () => false
  )
  const [paused, setPaused] = useState<boolean | null>(null)
  return [!(paused ?? reduced), setPaused] as const
}

// Figma "Video Chip", node 377:4875.
export function VideoChip({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 bg-white px-2.5 py-1.5 text-[13px] leading-5 font-medium whitespace-nowrap",
        className
      )}
    >
      <span aria-hidden="true" className="size-1.5 bg-raynx-blue" />
      {children}
    </p>
  )
}

// Figma "Video Player Bar", node 377:4874. There are no video files yet, so the
// bar runs its own clock over the still picture and loops.
export function VideoPlayerBar({
  duration,
  playing,
  onToggle,
  className,
}: {
  duration: number
  playing: boolean
  onToggle: () => void
  className?: string
}) {
  const bar = useRef<HTMLDivElement>(null)
  const inView = useInView(bar)
  const elapsed = useMotionValue(0)
  const width = useTransform(elapsed, (s) => `${(s / duration) * 100}%`)
  const [second, setSecond] = useState(0)

  useAnimationFrame((_, delta) => {
    if (!playing || !inView) return
    // A long frame (tab switch) must not make the clock leap.
    elapsed.set((elapsed.get() + Math.min(delta, 50) / 1000) % duration)
    setSecond(Math.floor(elapsed.get()))
  })

  return (
    <div
      ref={bar}
      className={cn(
        "flex items-center gap-4 bg-raynx-black/70 pr-4 backdrop-blur-sm",
        className
      )}
    >
      <button
        type="button"
        aria-label={playing ? "Pause video" : "Play video"}
        onClick={onToggle}
        className="flex size-[52px] shrink-0 items-center justify-center bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-raynx-blue"
      >
        <Image
          src={playing ? "/icons/pause.svg" : "/icons/play-blue.svg"}
          alt=""
          width={18}
          height={18}
        />
      </button>
      <div aria-hidden="true" className="h-1 min-w-0 flex-1 bg-white/35">
        <motion.div style={{ width }} className="h-full bg-raynx-blue" />
      </div>
      <p className="text-[13px] leading-5 font-medium whitespace-nowrap text-white tabular-nums">
        {clock(second)} / {clock(duration)}
      </p>
    </div>
  )
}
