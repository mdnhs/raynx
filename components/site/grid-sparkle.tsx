"use client"

import { animate, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef } from "react"

const CELL = 56
const SHADES = ["#ececee", "#e6e6e9", "#dfdfe3", "#d7d7dc", "#ceced4"]
const POOL = Array.from({ length: 32 }, (_, i) => i)
// One lit square for roughly this many in view.
const CELLS_PER_SPARK = 11

const between = (min: number, max: number) => min + Math.random() * (max - min)

// Squares of the backdrop grid fill with random greys, pop in, linger and fade.
export function GridSparkle() {
  const layer = useRef<HTMLDivElement>(null)
  const inView = useInView(layer)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const el = layer.current
    if (!el || !inView || reduceMotion) return
    let stopped = false
    const running = new Map<number, ReturnType<typeof animate>>()
    const taken = new Map<number, string>()

    // Cells sit on the same lines as the grid: columns counted out from the
    // middle, rows down from the top.
    const pickCell = (index: number) => {
      const columns = Math.ceil(el.clientWidth / 2 / CELL)
      const rows = Math.floor(el.clientHeight / CELL)
      const used = new Set(taken.values())
      let cell = ""
      for (let tries = 0; tries < 8 && (!cell || used.has(cell)); tries++) {
        const column = Math.floor(between(-columns, columns))
        cell = `${column},${Math.floor(between(1, rows - 1))}`
      }
      taken.set(index, cell)
      return cell.split(",").map(Number)
    }

    const light = (index: number, delay: number) => {
      const spark = el.children[index] as HTMLElement
      const count = Math.round(
        (el.clientWidth * el.clientHeight) / CELL ** 2 / CELLS_PER_SPARK
      )
      if (stopped || index >= count) return
      const [column, row] = pickCell(index)
      spark.style.left = `calc(50% + ${column * CELL + 1}px)`
      spark.style.top = `${row * CELL + 1}px`
      spark.style.backgroundColor =
        SHADES[Math.floor(Math.random() * SHADES.length)]
      const controls = animate(
        spark,
        { opacity: [0, 1, 1, 0], scale: [0.4, 1, 1, 1] },
        {
          delay,
          duration: between(2.2, 4.5),
          times: [0, 0.22, 0.65, 1],
          ease: "easeInOut",
        }
      )
      running.set(index, controls)
      controls.then(() => light(index, between(0, 0.8)))
    }

    POOL.forEach((index) => light(index, between(0, 3)))
    return () => {
      stopped = true
      running.forEach((controls) => controls.stop())
    }
  }, [inView, reduceMotion])

  return (
    <div ref={layer} className="absolute inset-0 overflow-hidden">
      {POOL.map((index) => (
        <span key={index} className="absolute size-[55px] opacity-0" />
      ))}
    </div>
  )
}
