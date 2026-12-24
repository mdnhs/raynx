"use client"

import Image from "next/image"
import { useState } from "react"

import { FilterChips } from "@/components/site/filter-chips"
import { Reveal } from "@/components/site/reveal-block"
import { SectionTitle } from "@/components/site/section-title"
import { CAREERS_EMAIL } from "@/lib/contact"

const JOBS = [
  ["Senior Product Designer", "Design", "Remote · Dhaka", "Full-time"],
  ["UI/UX Designer", "Design", "Remote", "Full-time"],
  ["Frontend Developer (React)", "Engineering", "Remote", "Full-time"],
  ["Flutter Developer", "Engineering", "Dhaka", "Full-time"],
  ["Webflow Developer", "Engineering", "Remote", "Contract"],
  ["Growth Marketing Manager", "Marketing", "London", "Full-time"],
].map(([title, department, location, type]) => ({
  title,
  department,
  location,
  type,
}))

const ALL = `All (${JOBS.length})`
const DEPARTMENTS = [ALL, "Design", "Engineering", "Marketing"]

const META = "text-base leading-[1.5] text-raynx-muted lg:w-[170px] lg:shrink-0"

// Figma "Open Roles", node 315:3154; the row is "Job Row", node 315:2965.
export function JobList() {
  const [department, setDepartment] = useState(ALL)
  const jobs = JOBS.filter(
    (job) => department === ALL || job.department === department
  )

  return (
    <div className="flex flex-col gap-10 lg:gap-12">
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <SectionTitle
          id="roles-title"
          badge="Open roles"
          title="Come build"
          accent="with us."
        />
        <FilterChips
          label="Filter roles by team"
          options={DEPARTMENTS}
          value={department}
          onChange={setDepartment}
        />
      </div>

      {/* Remounts with the filter, so the new set of rows reveals too. */}
      <Reveal
        key={department}
        as="ul"
        stagger
        className="border-t border-raynx-line"
      >
        {jobs.map((job) => (
          <li key={job.title} className="border-b border-raynx-line">
            <a
              href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
              className="group flex items-center gap-5 py-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-raynx-blue lg:gap-8 lg:py-8"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-2 lg:flex-row lg:items-center lg:gap-8">
                <h3 className="min-w-0 flex-1 font-display text-[22px] leading-[1.2] font-medium tracking-[-0.02em] transition-colors group-hover:text-raynx-blue lg:text-[26px]">
                  {job.title}
                </h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1 lg:flex-nowrap lg:gap-8">
                  <p className={META}>{job.department}</p>
                  <p className={META}>{job.location}</p>
                  <p className={META}>{job.type}</p>
                </div>
              </div>
              <span className="flex size-[52px] shrink-0 items-center justify-center border border-raynx-line bg-white transition-colors group-hover:border-raynx-blue">
                <Image
                  src="/careers/arrow.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                />
              </span>
            </a>
          </li>
        ))}
      </Reveal>
    </div>
  )
}
