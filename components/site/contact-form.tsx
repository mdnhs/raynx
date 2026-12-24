"use client"

import { useState } from "react"

import { CtaSubmit } from "@/components/site/cta-button"
import { CONTACT_EMAIL } from "@/lib/contact"

const SERVICES = ["Website", "Web App", "SaaS", "Mobile App", "MVP", "Branding"]
const BUDGETS = ["< $2k", "$2–5k", "$5–10k", "$10–20k", "$20–50k", "$50k+"]

const fieldClass =
  "w-full bg-[#f4f4f4] px-4 text-[15px] placeholder:text-raynx-faint focus-visible:outline-2 focus-visible:outline-raynx-blue transition-[background-color,box-shadow] duration-300 hover:bg-[#eeeef0] focus:bg-white focus:shadow-[0_10px_30px_-15px_rgb(46_91_255/0.45)]"

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <label className="group/field flex flex-col gap-2 text-[13px] leading-[17px] font-medium transition-colors duration-300 focus-within:text-raynx-blue">
      {label}
      <span className="relative block text-raynx-black">
        {children}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-raynx-gradient transition-[scale] duration-500 ease-out group-focus-within/field:scale-x-100 motion-reduce:transition-none"
        />
      </span>
    </label>
  )
}

function Chips({
  legend,
  name,
  type,
  options,
}: {
  legend: string
  name: string
  type: "checkbox" | "radio"
  options: string[]
}) {
  return (
    <fieldset>
      {/* Floated so the legend takes part in normal block layout. */}
      <legend className="float-left mb-2.5 w-full text-[13px] leading-[17px] font-medium">
        {legend}
      </legend>
      <div className="clear-left flex flex-wrap gap-2">
        {options.map((option, i) => (
          <label key={option} className="group/chip relative cursor-pointer">
            <input
              type={type}
              name={name}
              value={option}
              defaultChecked={i === 0}
              className="peer sr-only"
            />
            <span className="block bg-[#f4f4f4] px-3.5 py-[9px] text-[13px] leading-[17px] font-medium transition-[color,background-color,translate] duration-300 group-hover/chip:-translate-y-0.5 group-hover/chip:bg-raynx-line peer-checked:bg-raynx-blue peer-checked:text-white peer-checked:group-hover/chip:bg-raynx-blue peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-raynx-blue motion-reduce:translate-none! motion-reduce:transition-none">
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function ContactForm() {
  const [sent, setSent] = useState(false)

  // There is no form backend yet, so the enquiry is handed to the visitor's
  // own email app.
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `WhatsApp: ${data.get("whatsapp") || "-"}`,
      `Services: ${data.getAll("services").join(", ") || "-"}`,
      `Budget (USD): ${data.get("budget")}`,
      "",
      String(data.get("message")),
    ].join("\n")
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `New project enquiry from ${data.get("name")}`
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-labelledby="contact-form-title"
      className="flex flex-col items-start gap-6 bg-white px-5 py-8 sm:p-10 [&>div]:w-full [&>fieldset]:w-full [&>label]:w-full"
    >
      <h3
        id="contact-form-title"
        className="font-display text-2xl leading-9 font-medium tracking-[-0.02em] sm:text-[30px]"
      >
        Tell us about your project
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name">
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="John Doe"
            className={`${fieldClass} h-[52px]`}
          />
        </Field>
        <Field label="Email">
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={`${fieldClass} h-[52px]`}
          />
        </Field>
      </div>
      <Field label="WhatsApp number">
        <input
          name="whatsapp"
          type="tel"
          autoComplete="tel"
          placeholder="+880 1XXX-XXXXXX"
          className={`${fieldClass} h-[52px]`}
        />
      </Field>
      <Chips
        legend="Services"
        name="services"
        type="checkbox"
        options={SERVICES}
      />
      <Chips
        legend="Budget (USD)"
        name="budget"
        type="radio"
        options={BUDGETS}
      />
      <Field label="Message">
        <textarea
          name="message"
          required
          placeholder="Tell us about your goals, timeline and anything else…"
          className={`${fieldClass} block h-[140px] resize-none py-4 leading-5`}
        />
      </Field>
      <CtaSubmit>Submit</CtaSubmit>
      {sent && (
        <p role="status" className="text-sm text-raynx-muted">
          Your email app should open with the message ready to send. If it
          doesn&apos;t, write to us at {CONTACT_EMAIL}.
        </p>
      )}
    </form>
  )
}
