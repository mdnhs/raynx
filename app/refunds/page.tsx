import type { Metadata } from "next"

import { LegalEmail, LegalPage } from "@/components/site/legal-page"

const INTRO =
  "We want every client to feel confident working with us. This policy explains when refunds apply and how to request one."

export const metadata: Metadata = {
  title: "Refund Policy — Raynx",
  description: INTRO,
}

const SECTIONS = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <p>
        Because our work is custom and time-based, refunds are linked to project
        milestones. Work that has been delivered and approved is non-refundable.
      </p>
    ),
  },
  {
    id: "deposits",
    title: "Deposits",
    content: (
      <p>
        Project deposits secure your place in our schedule. If you cancel before
        kickoff, we refund the deposit minus any discovery work already
        completed.
      </p>
    ),
  },
  {
    id: "milestone-payments",
    title: "Milestone payments",
    content: (
      <p>
        Each milestone is reviewed with you before it’s invoiced. If a milestone
        doesn’t meet the agreed scope, we’ll revise it at no extra cost before
        payment is due.
      </p>
    ),
  },
  {
    id: "cancellations",
    title: "Cancellations",
    content: (
      <p>
        You can cancel a project at any time with written notice. We’ll invoice
        only for work completed up to that date and hand over everything
        produced.
      </p>
    ),
  },
  {
    id: "monthly-retainers",
    title: "Monthly retainers",
    content: (
      <p>
        Retainers can be paused or cancelled with 14 days’ notice. Unused hours
        don’t roll over, and the current month is non-refundable once started.
      </p>
    ),
  },
  {
    id: "how-to-request",
    title: "How to request a refund",
    content: (
      <p>
        Email <LegalEmail address="billing@raynx.com" /> with your invoice
        number and reason. We’ll respond within five business days and process
        approved refunds within 14 days.
      </p>
    ),
  },
]

// Figma "Legal — Refund Policy — Desktop 1440", node 316:3814.
export default function RefundsPage() {
  return (
    <LegalPage
      path="/refunds"
      title={["Refund", "Policy."]}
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
