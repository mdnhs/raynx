export const CONTACT_EMAIL = "hello@raynx.com"
export const CAREERS_EMAIL = "careers@raynx.com"

// Digits only, with country code. Until it is set, the WhatsApp button falls
// back to email.
const WHATSAPP_NUMBER: string = ""

export const WHATSAPP_URL = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}`
  : `mailto:${CONTACT_EMAIL}`

// Add each profile URL once it is known; until then its name shows unlinked.
export const SOCIALS = [
  { name: "Dribbble", icon: "/social/dribbble.svg", href: "" },
  { name: "Behance", icon: "/social/behance.svg", href: "" },
  { name: "Instagram", icon: "/social/instagram.svg", href: "" },
  { name: "LinkedIn", icon: "/social/linkedin.svg", href: "" },
]
