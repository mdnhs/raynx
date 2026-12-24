import type { Metadata } from "next"

import { CaseStudies } from "@/components/site/case-studies"
import { CtaBanner } from "@/components/site/cta-banner"
import { PageHero } from "@/components/site/page-hero"
import { ProjectGrid } from "@/components/site/project-grid"
import { SuccessStories } from "@/components/site/success-stories"

export const metadata: Metadata = {
  title: "Work — Raynx",
  description:
    "150+ products shipped for startups and scale-ups in 18 countries. A few we’re especially proud of.",
}

// Figma "Work — Desktop 1440", node 303:1378.
export default function WorkPage() {
  return (
    <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
      <PageHero
        badge="Our work"
        title="Work that"
        accent="moves the numbers."
        text="150+ products shipped for startups and scale-ups in 18 countries. Here are a few we’re especially proud of."
      />
      <ProjectGrid />
      <CaseStudies />
      <SuccessStories />
      <CtaBanner />
    </main>
  )
}
