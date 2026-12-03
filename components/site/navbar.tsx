"use client"

import { motion } from "motion/react"
import Image from "next/image"
import Link from "next/link"
import { useState, useSyncExternalStore } from "react"

import { CtaButton } from "@/components/site/cta-button"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasMenu: true },
  { label: "Work", href: "/work", hasMenu: true },
  { label: "Process", href: "/process" },
  { label: "Insights", href: "/insights" },
]

const LINK_CLASS =
  "flex items-center gap-1 text-base leading-none font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-raynx-blue"

function NavLink({
  label,
  href,
  hasMenu,
  className,
  onClick,
}: (typeof LINKS)[number] & { className?: string; onClick?: () => void }) {
  return (
    <Link href={href} onClick={onClick} className={cn(LINK_CLASS, className)}>
      {label}
      {hasMenu && (
        <Image src="/icons/chevron-down.svg" alt="" width={16} height={16} />
      )}
    </Link>
  )
}

// Load-in as on iboxlab.com: the logo mark spins up, the wordmark wipes open and
// everything else rises out of a blur, one after another.
const EXPO_OUT = [0.16, 1, 0.3, 1] as const
// The mark spans the first 28.9 of the lockup's 146.6 units.
const MARK_CENTER = 0.098
// Shows the resting state outright without motion or without scripts.
const NO_INTRO =
  "motion-reduce:transform-none! motion-reduce:opacity-100! motion-reduce:filter-none! motion-reduce:[clip-path:none]! [@media(scripting:none)]:transform-none! [@media(scripting:none)]:opacity-100! [@media(scripting:none)]:filter-none! [@media(scripting:none)]:[clip-path:none]!"

function Intro({
  delay,
  className,
  children,
}: {
  delay: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
      animate={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transitionEnd: { filter: "none" },
      }}
      transition={{ duration: 0.7, delay, ease: EXPO_OUT }}
      className={cn(NO_INTRO, className)}
    >
      {children}
    </motion.div>
  )
}

// The lockup in two stacked layers, so each part can arrive on its own.
function Logo() {
  const layer = (part: "mark" | "wordmark") => (
    <Image
      src={`/brand/raynx-${part}-black.svg`}
      alt=""
      width={146.631}
      height={40.906}
      preload
      className="size-full"
    />
  )
  return (
    <span className="relative block aspect-[146.631/40.906] w-[118px] lg:w-[146.631px]">
      <motion.span
        initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.7, ease: EXPO_OUT }}
        // Spins about the middle of the mark, not of the whole lockup.
        style={{ originX: MARK_CENTER }}
        className={cn("absolute inset-0", NO_INTRO)}
      >
        {layer("mark")}
      </motion.span>
      <motion.span
        initial={{ opacity: 0, x: -8, clipPath: "inset(0% 75% 0% 25%)" }}
        animate={{ opacity: 1, x: 0, clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 0.7, delay: 0.1, ease: EXPO_OUT }}
        className={cn("absolute inset-0", NO_INTRO)}
      >
        {layer("wordmark")}
      </motion.span>
    </span>
  )
}

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true })
  return () => window.removeEventListener("scroll", onChange)
}

// True once the page has moved, when the bar floats over other content.
function useScrolled() {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 8,
    () => false
  )
}

// Figma "Navbar", node 224:671. The design only covers desktop; the menu
// below `lg` follows the same styling.
export function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const scrolled = useScrolled()

  return (
    <header className="px-3 sm:px-6 lg:px-10">
      <div
        className={cn(
          // Solid white as drawn in Figma; frosted once content passes under it.
          "transition-[background-color,box-shadow,backdrop-filter] duration-300 motion-reduce:transition-none",
          scrolled || open
            ? "bg-white/70 shadow-[0_12px_32px_-12px_rgba(11,11,11,0.18)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-white"
        )}
      >
        <div className="flex items-center gap-6 px-4 py-3 lg:px-6 lg:py-4">
          <div className="flex min-w-0 flex-1 items-center">
            <Link
              href="/"
              aria-label="Raynx home"
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-raynx-blue"
            >
              <Logo />
            </Link>
          </div>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {LINKS.map((link, i) => (
              <Intro key={link.label} delay={0.15 + i * 0.05}>
                <NavLink {...link} />
              </Intro>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-3 lg:min-w-0 lg:flex-1">
            <Intro delay={0.45} className="hidden sm:block">
              <CtaButton href="/contact">Let’s talk</CtaButton>
            </Intro>
            <Intro delay={0.15} className="lg:hidden">
              <button
                type="button"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen(!open)}
                className="flex size-[52px] flex-col items-center justify-center gap-1.5 bg-raynx-black"
              >
                <span
                  className={cn(
                    "h-0.5 w-5 bg-white transition-transform",
                    open && "translate-y-1 rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "h-0.5 w-5 bg-white transition-transform",
                    open && "-translate-y-1 -rotate-45"
                  )}
                />
              </button>
            </Intro>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="flex max-h-[calc(100svh-7rem)] flex-col overflow-y-auto overscroll-contain border-t border-raynx-canvas px-4 pb-4 lg:hidden"
          >
            {LINKS.map((link) => (
              <NavLink
                key={link.label}
                {...link}
                onClick={close}
                className="justify-between border-b border-raynx-canvas py-4"
              />
            ))}
            <CtaButton
              href="/contact"
              onClick={close}
              className="mt-4 justify-between sm:hidden"
            >
              Let’s talk
            </CtaButton>
          </nav>
        )}
      </div>
    </header>
  )
}
