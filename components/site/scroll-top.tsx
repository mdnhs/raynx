"use client"

import { useLenis } from "lenis/react"
import { usePathname } from "next/navigation"
import { useEffect, useLayoutEffect, useRef } from "react"

// Starts every newly opened page at the top. Lenis keeps its own scroll target,
// which would otherwise carry the old page's position (or a still running glide)
// into the new one. Back, forward and #section links keep their own position.
export function ScrollTop() {
  const pathname = usePathname()
  const lenis = useLenis()
  const shown = useRef(pathname)
  const traversed = useRef(false)

  useEffect(() => {
    const onPopState = () => {
      traversed.current = true
    }
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  useLayoutEffect(() => {
    if (shown.current === pathname) return
    shown.current = pathname
    const keep = traversed.current || window.location.hash
    traversed.current = false
    if (keep) return
    // stop() is what cancels a glide in progress; start() then picks up from
    // wherever the window is.
    lenis?.stop()
    window.scrollTo(0, 0)
    lenis?.start()
  }, [pathname, lenis])

  return null
}
