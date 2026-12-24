"use client"

import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

// A highlight that glides to whichever `[data-row]` the pointer is on. It sits
// beside the rows inside a `relative` box, and is placed over or under them by
// the classes it is given.
export function RowGlide({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const glide = ref.current
    const box = glide?.parentElement
    if (!glide || !box) return
    const move = (event: PointerEvent) => {
      const row = (event.target as Element).closest("[data-row]")
      if (!row) return
      const at = row.getBoundingClientRect()
      // The first row is jumped to, so the highlight never flies in from the top.
      glide.style.transitionProperty = glide.dataset.on
        ? "translate, height, opacity"
        : "opacity"
      glide.style.translate = `0 ${at.top - box.getBoundingClientRect().top}px`
      glide.style.height = `${at.height}px`
      glide.dataset.on = "true"
    }
    const leave = () => delete glide.dataset.on
    box.addEventListener("pointerover", move)
    box.addEventListener("pointerleave", leave)
    return () => {
      box.removeEventListener("pointerover", move)
      box.removeEventListener("pointerleave", leave)
    }
  }, [])

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 h-0 opacity-0 duration-500 ease-out data-on:opacity-100 motion-reduce:transition-none!",
        className
      )}
    />
  )
}
