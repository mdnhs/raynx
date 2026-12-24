"use client"

import { useEffect } from "react"

const EASE =
  "translate 0.4s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s, color 0.3s, border-color 0.3s"

// Anything marked `data-magnetic` leans towards the mouse while under it. One
// listener serves the whole site; touch and reduced motion are left alone.
export function Magnetic() {
  useEffect(() => {
    if (
      !matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)")
        .matches
    )
      return
    let held: HTMLElement | null = null
    const release = () => {
      if (held) held.style.translate = ""
      held = null
    }
    const move = (event: PointerEvent) => {
      const next = (event.target as Element).closest<HTMLElement>(
        "[data-magnetic]"
      )
      if (next !== held) release()
      if (!next) return
      held = next
      const box = next.getBoundingClientRect()
      const x = event.clientX - box.left - box.width / 2
      const y = event.clientY - box.top - box.height / 2
      next.style.transition = EASE
      next.style.translate = `${x * 0.12}px ${y * 0.25}px`
    }
    document.addEventListener("pointermove", move)
    document.documentElement.addEventListener("pointerleave", release)
    return () => {
      release()
      document.removeEventListener("pointermove", move)
      document.documentElement.removeEventListener("pointerleave", release)
    }
  }, [])
  return null
}
