import type { Metadata } from "next"

import { LegalEmail, LegalPage } from "@/components/site/legal-page"

const INTRO =
  "Your privacy matters to us. This policy explains what personal data we collect, why we collect it and how you can control it."

export const metadata: Metadata = {
  title: "Privacy Policy — Raynx",
  description: INTRO,
}

const SECTIONS = [
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: (
      <>
        <p>
          We collect information you give us directly — such as your name,
          email, company and project details when you fill in a form or book a
          call.
        </p>
        <p>
          We also collect basic usage data, like pages visited and device type,
          to understand how our website is used.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use your information",
    content: (
      <p>
        We use your data to reply to enquiries, deliver our services, send
        invoices and, if you opt in, share our newsletter. We never sell your
        personal data.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies & analytics",
    content: (
      <p>
        We use essential cookies to make the site work and analytics cookies to
        improve it. You can accept or decline non-essential cookies at any time.
      </p>
    ),
  },
  {
    id: "third-parties",
    title: "Sharing with third parties",
    content: (
      <p>
        We share data only with trusted providers that help us run our business
        — such as hosting, email and payment tools — and only as much as they
        need.
      </p>
    ),
  },
  {
    id: "data-retention",
    title: "Data retention",
    content: (
      <p>
        We keep personal data only for as long as needed for the purposes above,
        or as required by law. Enquiries that don’t become projects are deleted
        after 24 months.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    content: (
      <p>
        You can request access to, correction of or deletion of your personal
        data at any time. You can also object to processing or ask us to
        transfer your data.
      </p>
    ),
  },
  {
    id: "contact-us",
    title: "Contact us",
    content: (
      <p>
        For any privacy question or request, email{" "}
        <LegalEmail address="privacy@raynx.com" />. We aim to respond within 30
        days.
      </p>
    ),
  },
]

/* Figma "Legal — Privacy Policy — Desktop 1440", node 316:3607. */
export default function PrivacyPage() {
  return (
    <LegalPage
      path="/privacy"
      title={["Privacy", "Policy."]}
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
