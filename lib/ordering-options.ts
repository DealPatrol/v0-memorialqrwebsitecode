import { CONCIERGE_PRODUCTS, DIGITAL_MEMORIAL_PRODUCT } from "@/lib/catalog"
import { DIGITAL_MEMORIAL_CHECKOUT_PATH, digitalMemorialFeatures } from "@/lib/digital-memorial"
import { HOSTING_INCLUDED_YEARS } from "@/lib/hosting"

/**
 * The two paid ways to get a memorial page, side by side. Prices come from lib/catalog.ts, the
 * same source checkout charges from. The concierge list repeats what /concierge already says it
 * does; nothing here adds a turnaround time, a result, or a number that is not on that page.
 */
const CONCIERGE_PRODUCT = CONCIERGE_PRODUCTS.find((product) => product.id === "concierge-digital")!

export const CONCIERGE_CHECKOUT_PATH = `/checkout/simple?product=${CONCIERGE_PRODUCT.id}`

export type OrderingOption = {
  key: "self" | "concierge"
  label: string
  name: string
  price: number
  summary: string
  features: string[]
  cta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
}

export const ORDERING_OPTIONS_HEADING = "Two ways to order a memorial page"
export const ORDERING_OPTIONS_INTRO =
  "Both are a one-time payment with no monthly fee. Nothing is shipped either way."
export const ORDERING_OPTIONS_NOTE =
  "Not sure? You can start with the page yourself and add photos and stories whenever you are ready."

export const ORDERING_OPTIONS: OrderingOption[] = [
  {
    key: "self",
    label: "You build it",
    name: DIGITAL_MEMORIAL_PRODUCT.name,
    price: DIGITAL_MEMORIAL_PRODUCT.price,
    summary: "Order the page and a QR code, then add the photos and stories yourself.",
    features: digitalMemorialFeatures().filter((feature) => feature !== "Nothing is shipped"),
    cta: { label: "Order a Digital Memorial", href: DIGITAL_MEMORIAL_CHECKOUT_PATH },
  },
  {
    key: "concierge",
    label: "We build it",
    name: "Concierge Service",
    price: CONCIERGE_PRODUCT.price,
    summary: "Send us the photos, videos, and details. Our team builds the page and sends it to you to review.",
    features: [
      "We organize your photos into galleries",
      "We add your videos to the page",
      "We write the life story from what you send",
      "We design and lay out the page",
      "You review it and we make adjustments",
      `${HOSTING_INCLUDED_YEARS} years of hosting included`,
    ],
    cta: { label: "Order the Concierge Service", href: CONCIERGE_CHECKOUT_PATH },
    secondaryCta: { label: "See how it works", href: "/concierge" },
  },
]
