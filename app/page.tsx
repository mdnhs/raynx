import { CaseStudies } from "@/components/site/case-studies"
import { Contact } from "@/components/site/contact"
import { Culture } from "@/components/site/culture"
import { Faq } from "@/components/site/faq"
import { FeaturedProjects } from "@/components/site/featured-projects"
import { Footer } from "@/components/site/footer"
import { Hero } from "@/components/site/hero"
import { ImpactStats } from "@/components/site/impact-stats"
import { Navbar } from "@/components/site/navbar"
import { Process } from "@/components/site/process"
import { SuccessStories } from "@/components/site/success-stories"
import { TrustedLogos } from "@/components/site/trusted-logos"
import { WhyChooseUs } from "@/components/site/why-choose-us"

export default function Page() {
  return (
    <div className="min-h-svh overflow-x-clip pt-3 pb-3 lg:pt-5 lg:pb-5">
      <div className="sticky top-3 z-50 mx-auto w-full max-w-[1440px] lg:top-5 lg:px-5">
        <Navbar />
      </div>
      <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
        <Hero />
        <TrustedLogos />
        <ImpactStats />
        <CaseStudies />
        <FeaturedProjects />
        <Process />
        <SuccessStories />
        <WhyChooseUs />
        <Contact />
        <Culture />
        <Faq />
      </main>
      <div className="mt-3 lg:mt-5 lg:px-5">
        <Footer />
      </div>
    </div>
  )
}
