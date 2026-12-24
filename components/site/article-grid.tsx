"use client"

import { useState } from "react"

import { ARTICLES, ArticleCard } from "@/components/site/article-card"
import { FilterChips } from "@/components/site/filter-chips"
import { Reveal } from "@/components/site/reveal-block"
import { SectionTitle } from "@/components/site/section-title"

const CATEGORIES = [
  "All",
  "Design",
  "Development",
  "Product",
  "Growth",
  "Studio",
]

// Figma "Articles", node 305:2071.
export function ArticleGrid() {
  const [category, setCategory] = useState(CATEGORIES[0])
  const articles = ARTICLES.filter(
    (article) => category === "All" || article.category === category
  )

  return (
    <section aria-labelledby="articles-title" className="bg-white">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-5 py-16 lg:gap-14 lg:py-[120px]">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <SectionTitle
            id="articles-title"
            badge="Latest articles"
            title="Fresh thinking,"
            accent="every week."
          />
          <FilterChips
            label="Filter articles"
            options={CATEGORIES}
            value={category}
            onChange={setCategory}
          />
        </div>

        {/* Remounts with the filter, so the new set of cards reveals too. */}
        <Reveal
          key={category}
          as="ul"
          stagger
          className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-14"
        >
          {articles.map((article) => (
            <ArticleCard key={article.title} article={article} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
