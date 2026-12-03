import type { Metadata } from "next"
import { Bricolage_Grotesque, DM_Sans } from "next/font/google"
import { ReactLenis } from "lenis/react"

import "lenis/dist/lenis.css"
import "./globals.css"
import { cn } from "@/lib/utils"

const dmSans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-sans",
})

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://raynx.ie"),
  title: "Raynx — We design & build brands that move",
  description:
    "Raynx is a design-led digital agency. We help startups and growing brands launch faster with UI/UX design, development, SEO and growth marketing under one roof.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "font-sans antialiased",
        dmSans.variable,
        bricolage.variable
      )}
    >
      <body>
        {/* Smooth wheel scrolling. Lenis stands down for reduced motion, and
            leaves nested scrollers (menu, stories, textarea) to the browser. */}
        <ReactLenis
          root
          options={{ autoRaf: true, anchors: true, allowNestedScroll: true }}
        />
        {children}
      </body>
    </html>
  )
}
