"use client"

import { usePathname } from "next/navigation"
import { ViewTransition } from "react"

// Fades one page out and the next one in. The animations are in globals.css;
// browsers without view transitions simply swap the pages.
export function PageTransition({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  return (
    <ViewTransition
      key={path}
      enter="page-enter"
      exit="page-exit"
      default="none"
    >
      {children}
    </ViewTransition>
  )
}
