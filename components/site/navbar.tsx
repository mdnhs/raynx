"use client"

import { MotionConfig, motion } from "motion/react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"

import { CtaButton } from "@/components/site/cta-button"
import { PANEL } from "@/components/site/menu-panel"
import { ServicesMenu } from "@/components/site/services-menu"
import { WorkMenu } from "@/components/site/work-menu"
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
  "flex items-center gap-1 text-base leading-none font-medium whitespace-nowrap transition-colors duration-300 hover:text-raynx-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-raynx-blue"

// The navbar's button alone is rounded; its arrow box is the last child.
const ROUNDED_CTA = "overflow-clip rounded-[14px] *:last:rounded-[8px]"

// A link stays highlighted on its own page and the pages under it.
function useActive(href: string) {
  const path = usePathname()
  return href === "/" ? path === "/" : `${path}/`.startsWith(`${href}/`)
}

// The arrow takes the colour of its label, and turns over while its menu is
// open. The file is used as a mask so that it can be coloured.
function Chevron({ open = false }: { open?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block size-4 shrink-0 bg-current mask-[url(/icons/chevron-down.svg)] transition-transform duration-300 ease-out motion-reduce:transition-none",
        open && "rotate-180"
      )}
    />
  )
}

function NavLink({
  label,
  href,
  hasMenu,
  className,
  onClick,
}: (typeof LINKS)[number] & { className?: string; onClick?: () => void }) {
  const active = useActive(href)
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(LINK_CLASS, active && "text-raynx-blue", className)}
    >
      {label}
      {hasMenu && <Chevron />}
    </Link>
  )
}

// Load-in as on iboxlab.com: the links and buttons rise out of a blur, one after
// another.
const EXPO_OUT = [0.16, 1, 0.3, 1] as const
// Shows the resting state outright without motion or without scripts.
const NO_INTRO =
  "motion-reduce:transform-none! motion-reduce:opacity-100! motion-reduce:filter-none! [@media(scripting:none)]:transform-none! [@media(scripting:none)]:opacity-100! [@media(scripting:none)]:filter-none!"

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

// The lockup in two stacked layers: the mark stays put while the wordmark
// slides out of it, on a loop.
function Logo() {
  const layer = (part: "mark" | "wordmark", className?: string) => (
    <Image
      src={`/brand/raynx-${part}-black.svg`}
      alt=""
      width={146.631}
      height={40.906}
      preload
      className={cn("absolute inset-0 size-full", className)}
    />
  )
  return (
    <span className="relative block aspect-[146.631/40.906] w-[118px] lg:w-[146.631px]">
      {layer(
        "wordmark",
        "animate-logo-wordmark will-change-transform motion-reduce:animate-none"
      )}
      {layer("mark")}
    </span>
  )
}

const MENUS = [
  { label: "Services", id: "services-menu", Panel: ServicesMenu },
  { label: "Work", id: "work-menu", Panel: WorkMenu },
]

// Opens a mega menu on hover (Figma nodes 320:4200 and 320:4336). The label
// stays a plain link; the chevron is the control for touch and keyboard.
function MenuLink({
  label,
  href,
  id,
  open,
  setOpen,
}: {
  label: string
  href: string
  id: string
  open: boolean
  setOpen: (open: boolean) => void
}) {
  const active = useActive(href)
  return (
    <div
      // Colours the label and arrow together, whichever is hovered.
      className={cn(
        "flex items-center gap-1 transition-colors duration-300 hover:text-raynx-blue",
        (open || active) && "text-raynx-blue"
      )}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
    >
      <Link
        href={href}
        onClick={() => setOpen(false)}
        aria-current={active ? "page" : undefined}
        className={LINK_CLASS}
      >
        {label}
      </Link>
      <button
        type="button"
        aria-label={`${label} menu`}
        aria-expanded={open}
        aria-controls={id}
        onClick={(e) => {
          const pointer = (e.nativeEvent as PointerEvent).pointerType
          const next = pointer === "mouse" || !open
          setOpen(next)
          // From the keyboard, move into the menu.
          if (next && e.detail === 0) {
            requestAnimationFrame(() =>
              requestAnimationFrame(() =>
                document.getElementById(id)?.querySelector("a")?.focus()
              )
            )
          }
        }}
        className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-raynx-blue"
      >
        <Chevron open={open} />
      </button>
    </div>
  )
}

// Figma "Navbar / V2", node 375:4395. The design only covers desktop; the menu
// below `lg` follows the same styling.
export function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  // The id of the open mega menu, and whether it took over from another one.
  const [{ menu, swap }, setMenus] = useState({
    menu: null as string | null,
    swap: false,
  })
  const setMenu = useCallback((id: string | null) => {
    setMenus((now) =>
      now.menu === id ? now : { menu: id, swap: !!now.menu && !!id }
    )
  }, [])
  const header = useRef<HTMLElement>(null)
  // A short grace period, so that a pointer slipping off does not shut the menu.
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const showMenu = (id: string | null) => {
    clearTimeout(timer.current)
    setMenu(id)
  }

  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      if (document.getElementById(menu)?.contains(document.activeElement)) {
        header.current
          ?.querySelector<HTMLElement>(`[aria-controls="${menu}"]`)
          ?.focus()
      }
      setMenu(null)
    }
    const onDown = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setMenu(null)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
  }, [menu, setMenu])

  return (
    <header ref={header} className="px-3 sm:px-6 lg:px-10">
      <div
        className="relative"
        onPointerEnter={() => clearTimeout(timer.current)}
        onPointerLeave={(e) => {
          if (e.pointerType !== "mouse") return
          timer.current = setTimeout(() => setMenu(null), 200)
        }}
        onBlur={(e) => {
          const next = e.relatedTarget as Node | null
          if (next && !e.currentTarget.contains(next)) showMenu(null)
        }}
      >
        <div
          className={cn(
            // Glass, so page content shows through. The edge is a ring so that it
            // does not add to the 84px height.
            "overflow-clip rounded-[20px] [view-transition-name:site-header] shadow-[0_8px_24px_rgba(10,10,26,0.06)] inset-ring inset-ring-white/85 backdrop-blur-md lg:rounded-[28px]",
            open ? "bg-white/90" : "bg-white/68"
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

            <nav
              aria-label="Main"
              className="hidden items-center gap-8 lg:flex"
            >
              {LINKS.map((link, i) => {
                const mega = MENUS.find((item) => item.label === link.label)
                return (
                  <Intro key={link.label} delay={0.15 + i * 0.05}>
                    {mega ? (
                      <MenuLink
                        {...link}
                        id={mega.id}
                        open={menu === mega.id}
                        setOpen={(open) => showMenu(open ? mega.id : null)}
                      />
                    ) : (
                      <div onPointerEnter={() => showMenu(null)}>
                        <NavLink {...link} />
                      </div>
                    )}
                  </Intro>
                )
              })}
            </nav>

            <div className="flex items-center justify-end gap-3 lg:min-w-0 lg:flex-1">
              <Intro delay={0.45} className="hidden sm:block">
                <CtaButton href="/contact" className={ROUNDED_CTA}>
                  Let’s talk
                </CtaButton>
              </Intro>
              <Intro delay={0.15} className="lg:hidden">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls="mobile-menu"
                  aria-label={open ? "Close menu" : "Open menu"}
                  onClick={() => setOpen(!open)}
                  className="flex size-[52px] flex-col items-center justify-center gap-1.5 rounded-[14px] bg-raynx-black"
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
                className={cn("mt-4 justify-between sm:hidden", ROUNDED_CTA)}
              >
                Let’s talk
              </CtaButton>
            </nav>
          )}
        </div>

        <MotionConfig reducedMotion="user">
          {MENUS.map(({ id, Panel }) => (
            // The wrapper spans the gap below the bar, so the pointer can cross it.
            <div
              key={id}
              className={cn(
                "absolute inset-x-0 top-full hidden pt-2 lg:block",
                menu !== id && "pointer-events-none"
              )}
            >
              <motion.div
                id={id}
                initial="closed"
                animate={menu === id ? "open" : "closed"}
                custom={swap}
                variants={PANEL}
                className="origin-top"
              >
                <Panel onNavigate={() => showMenu(null)} />
              </motion.div>
            </div>
          ))}
        </MotionConfig>
      </div>
    </header>
  )
}
