import { motion, type Variants } from "motion/react"
import Link from "next/link"

import { cn } from "@/lib/utils"

export const CAPTION =
  "text-xs leading-4 font-medium tracking-[0.72px] text-raynx-faint uppercase"
export const LABEL = "text-[13px] leading-5 font-medium"
export const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-raynx-blue"

export const EXPO_OUT = [0.16, 1, 0.3, 1] as const

// The panel drops in from under the navbar, and drifts back quicker than it
// came. `swap` is one menu taking over from another: the cards then trade places
// at once, as fading both would let the page blink through.
const AT_ONCE = { duration: 0 }

export const PANEL: Variants = {
  closed: (swap: boolean) => ({
    opacity: 0,
    y: -16,
    scale: 0.98,
    transition: swap ? AT_ONCE : { duration: 0.2, ease: "easeIn" },
    transitionEnd: { visibility: "hidden" },
  }),
  open: (swap: boolean) => ({
    visibility: "visible",
    opacity: 1,
    y: 0,
    scale: 1,
    transition: swap ? AT_ONCE : { duration: 0.5, ease: EXPO_OUT },
  }),
}

const RISE: Variants = {
  closed: { opacity: 0, y: 16, transition: { duration: 0.15 } },
  open: (step: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.06 + step * 0.045, ease: EXPO_OUT },
  }),
}

// A piece of a menu that rises as its panel opens; `step` sets its turn.
export function Rise({
  step,
  as = "div",
  ...props
}: Omit<React.ComponentProps<typeof motion.div>, "variants" | "custom"> & {
  step: number
  as?: "div" | "li"
}) {
  const Tag = motion[as] as typeof motion.div
  return <Tag variants={RISE} custom={step} {...props} />
}

// The row tint. It is one element shared by a menu's rows, so it glides from the
// row the pointer left to the one it reached.
export function Glide({ id }: { id: string }) {
  return (
    <motion.span
      aria-hidden="true"
      data-glide
      layoutId={id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 38 }}
      className="absolute inset-0 -z-10 bg-[#f7f7f7]"
    />
  )
}

// The arrow after a text link, which leans forward when its `group` is hovered.
export function Lean() {
  return (
    <span
      aria-hidden="true"
      className="ml-1 inline-block transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
    >
      →
    </span>
  )
}

// The card and footer bar shared by the navbar's mega menus.
export function MenuPanel({
  children,
  footer,
  action,
  onNavigate,
}: {
  children: React.ReactNode
  footer: React.ReactNode
  action: { href: string; label: string }
  onNavigate: () => void
}) {
  // Scrolls only on a window too short for the menu, and without a scrollbar.
  // The inner clip keeps the rising pieces from counting as overflow.
  return (
    <div className="max-h-[calc(100svh-8.5rem)] [scrollbar-width:none] overflow-y-auto overscroll-contain rounded-[20px] border border-raynx-line bg-white shadow-[0_24px_48px_rgba(0,0,0,0.06)] lg:rounded-[28px]">
      <div className="overflow-clip">
        {children}
        <Rise
          step={6}
          className="flex items-center justify-between gap-4 border-t border-raynx-line bg-[#f7f7f7] px-8 py-[18px]"
        >
          {footer}
          <Link
            href={action.href}
            onClick={onNavigate}
            className={cn(
              LABEL,
              "group transition-colors hover:text-raynx-blue",
              FOCUS
            )}
          >
            {action.label}
            <Lean />
          </Link>
        </Rise>
      </div>
    </div>
  )
}
