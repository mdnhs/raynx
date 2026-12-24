import { GridSparkle } from "@/components/site/grid-sparkle"
import { cn } from "@/lib/utils"

// Figma "Background" (nodes 238:1612, 270:1856): a 56px grid faded out towards
// the edges.
export function GridBackdrop({
  className,
  sparkle = false,
}: {
  className?: string
  /** Lights up random squares; the edge fades apply to them too. */
  sparkle?: boolean
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-x-0 top-0", className)}
    >
      <div className="backdrop-drift absolute inset-0 bg-[linear-gradient(to_right,var(--color-raynx-grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-raynx-grid)_1px,transparent_1px)] bg-[length:56px_56px] bg-[position:calc(50%+28px)_0]" />
      {sparkle && <GridSparkle />}
      <div className="absolute inset-0 bg-[radial-gradient(50%_62%_at_50%_42%,rgb(244_244_245/0),rgb(244_244_245/0.25)_45%,rgb(244_244_245))]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(244_244_245),rgb(244_244_245/0)_16%,rgb(244_244_245/0)_72%,rgb(244_244_245))]" />
    </div>
  )
}
