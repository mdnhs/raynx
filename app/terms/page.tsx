import type { Metadata } from "next"

import { LegalEmail, LegalPage } from "@/components/site/legal-page"

const INTRO =
  "These terms govern every project you start with Raynx Digital Solutions Ltd. By signing a proposal or using our website, you agree to them."

export const metadata: Metadata = {
  title: "Terms & Conditions — Raynx",
  description: INTRO,
}

const SECTIONS = [
  {
    id: "acceptance-of-terms",
    title: "Acceptance of terms",
    content: (
      <p>
        By accessing our website or engaging our services, you agree to be bound
        by these terms. If you are entering into them on behalf of a company,
        you confirm you have authority to do so.
      </p>
    ),
  },
  {
    id: "our-services",
    title: "Our services",
    content: (
      <p>
        We provide design, development and marketing services as described in
        each signed proposal. The proposal defines scope, deliverables, timeline
        and fees for that project.
      </p>
    ),
  },
  {
    id: "scope-and-changes",
    title: "Project scope & changes",
    content: (
      <p>
        Changes to agreed scope are handled through written change requests.
        We’ll estimate the impact on timeline and cost before any additional
        work begins.
      </p>
    ),
  },
  {
    id: "payments-and-invoicing",
    title: "Payments & invoicing",
    content: (
      <>
        <p>
          Projects typically start with a 40% deposit, with the balance invoiced
          against milestones. Invoices are payable within 14 days of issue.
        </p>
        <p>
          Late payments may pause work until the account is brought up to date.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    content: (
      <p>
        Once all invoices are paid in full, ownership of final deliverables
        transfers to you. We may show non-confidential work in our portfolio
        unless agreed otherwise.
      </p>
    ),
  },
  {
    id: "confidentiality",
    title: "Confidentiality",
    content: (
      <p>
        Both parties agree to keep confidential information private and to use
        it only for the purpose of the project. We’re happy to sign an NDA on
        request.
      </p>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of liability",
    content: (
      <p>
        Our total liability for any claim is limited to the fees paid for the
        services that gave rise to that claim, to the extent permitted by law.
      </p>
    ),
  },
]

// Figma "Legal — Terms & Conditions — Desktop 1440", node 316:3400.
export default function TermsPage() {
  return (
    <LegalPage
      path="/terms"
      title={["Terms &", "Conditions."]}
      updated="November 1, 2026"
      intro={INTRO}
      sections={SECTIONS}
      note={
        <>
          Questions about this policy? Email{" "}
          <LegalEmail address="legal@raynx.com" /> and we’ll reply within two
          business days.
        </>
      }
    />
  )
}
