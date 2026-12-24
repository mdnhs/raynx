"use client"

import { useEffect, useRef } from "react"

const TONES = {
  blue: "bg-[radial-gradient(360px_circle_at_var(--x,50%)_var(--y,0%),rgb(46_91_255/0.1),transparent_70%)]",
  light:
    "bg-[radial-gradient(360px_circle_at_var(--x,50%)_var(--y,0%),rgb(255_255_255/0.12),transparent_70%)]",
  // The three colours of the brand, for wide dark bands.
  brand:
    "bg-[radial-gradient(520px_circle_at_var(--x,50%)_var(--y,50%),rgb(232_69_155/0.22),rgb(108_59_245/0.16)_45%,transparent_70%)]",
}

// A soft light that follows the pointer across a card. The card must carry
// `group relative isolate`; the light sits above its background and under its
// content.
export function Spotlight({ tone = "blue" }: { tone?: keyof typeof TONES }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const light = ref.current
    const card = light?.parentElement
    if (!light || !card) return
    const move = (event: PointerEvent) => {
      const box = card.getBoundingClientRect()
      light.style.setProperty("--x", `${event.clientX - box.left}px`)
      light.style.setProperty("--y", `${event.clientY - box.top}px`)
    }
    card.addEventListener("pointermove", move)
    card.addEventListener("pointerdown", move)
    return () => {
      card.removeEventListener("pointermove", move)
      card.removeEventListener("pointerdown", move)
    }
  }, [])

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={
        "pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-active:opacity-100 " +
        TONES[tone]
      }
    />
  )
}
