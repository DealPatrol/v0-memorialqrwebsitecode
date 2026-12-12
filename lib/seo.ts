import type { Metadata } from "next"
import { adLandingPages } from "@/lib/ad-landings"
import { CONCIERGE_PRODUCTS, DIGITAL_MEMORIAL_PRODUCT, PLAQUE_PRICE } from "@/lib/catalog"
import { cremationQrPages } from "@/lib/cremation-qr-pages"
import { digitalLandingPages } from "@/lib/digital-landing"
import {
  DIGITAL_MEMORIAL_META_DESCRIPTION,
  DIGITAL_MEMORIAL_PATH,
  DIGITAL_MEMORIAL_TITLE,
} from "@/lib/digital-memorial"
import { EXAMPLE_MEMORIAL_DESCRIPTION, EXAMPLE_MEMORIAL_PATH, EXAMPLE_MEMORIAL_TITLE } from "@/lib/example-memorial"
import { HOSTING_INCLUDED_YEARS } from "@/lib/hosting"
import {
  KEEPSAKE_COLLECTION_DESCRIPTION,
  KEEPSAKE_COLLECTION_PATH,
  KEEPSAKE_COLLECTION_TITLE,
} from "@/lib/keepsake-collection"
import { graveQrPages } from "@/lib/grave-qr-pages"
import { longTailPages } from "@/lib/long-tail"
import { christmasMemorial } from "@/lib/christmas-memorial"
import { eulogyPage } from "@/lib/eulogy"
import { obituaryPage } from "@/lib/obituary"
import { SITE_NAME, SITE_URL } from "@/lib/site"
import { sympathyGiftPages } from "@/lib/sympathy-gift-pages"

/**
 * Search Console HTML-tag verification. Next.js renders this as
 * `<meta name="google-site-verification" content="...">`.
 * An empty or whitespace-only value omits the tag.
 * The root layout reads this at build time.
 */
export function googleSiteVerificationTag(raw: string | undefined): { google: string } | undefined {
  const token = raw?.trim()
  if (!token) return undefined
  return { google: token }
}

const conciergeOffer = CONCIERGE_PRODUCTS.find((product) => product.id === "concierge-digital")

if (!conciergeOffer) {
  throw new Error("Concierge digital offer is missing from the catalog")
}

/** Real charged amounts. Descriptions and JSON-LD must use these, not rounded marketing numbers. */
export const CONCIERGE_PRICE_AMOUNT = conciergeOffer.price
/** Keepsakes include hosting. There is no recurring plan. */
export const HOSTING_INCLUDED_TEXT = `${HOSTING_INCLUDED_YEARS} years of hosting included`
export const CONCIERGE_PRICE_LABEL = `$${conciergeOffer.price.toFixed(2)}`

export type ChangeFrequency = "daily" | "weekly" | "monthly" | "yearly"

export type SeoPage = {
  path: string
  title: string
  description: string
  file: string
  changeFrequency: ChangeFrequency
  priority: number
  index: boolean
  inSitemap: boolean
}

const years = HOSTING_INCLUDED_YEARS
const concierge = CONCIERGE_PRICE_LABEL
const plaque = `$${PLAQUE_PRICE.toFixed(2)}`
const digital = `$${DIGITAL_MEMORIAL_PRODUCT.price.toFixed(2)}`

export const publicPages = {
  home: {
    path: "/",
    title: "Memorial QR Codes for Loved Ones & Pets | MemorialsQR",
    description: `A memorial QR code opens a page of photos and stories for a loved one or pet. ${years} years of hosting is included, with no recurring fees. From ${digital} today.`,
    file: "app/page.tsx",
    changeFrequency: "weekly",
    priority: 1,
    index: true,
    inSitemap: true,
  },
  keepsakes: {
    path: KEEPSAKE_COLLECTION_PATH,
    title: KEEPSAKE_COLLECTION_TITLE,
    description: KEEPSAKE_COLLECTION_DESCRIPTION,
    file: "app/keepsakes/page.tsx",
    changeFrequency: "weekly",
    priority: 0.9,
    index: true,
    inSitemap: true,
  },
  digitalMemorial: {
    path: DIGITAL_MEMORIAL_PATH,
    title: DIGITAL_MEMORIAL_TITLE,
    description: DIGITAL_MEMORIAL_META_DESCRIPTION,
    file: "app/digital-memorial/page.tsx",
    changeFrequency: "weekly",
    priority: 0.9,
    index: true,
    inSitemap: true,
  },
  exampleMemorial: {
    path: EXAMPLE_MEMORIAL_PATH,
    title: EXAMPLE_MEMORIAL_TITLE,
    description: EXAMPLE_MEMORIAL_DESCRIPTION,
    file: "app/example-memorial/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  store: {
    path: "/store",
    title: "QR Memorial Keepsakes | MemorialsQR",
    description: `Order a digital memorial page and QR code today for ${digital}. Metal QR plaques are on the waitlist. ${years} years of hosting included. No recurring fees.`,
    file: "app/store/page.tsx",
    changeFrequency: "weekly",
    priority: 0.9,
    index: true,
    inSitemap: true,
  },
  tombstones: {
    path: "/memorial-qr-codes-tombstones",
    title: "Memorial QR Code for a Headstone Visit | MemorialsQR",
    description: `A memorial QR code opens a page of photos and stories, handy at a grave visit. We do not sell headstone markers. ${years} years of hosting included.`,
    file: "app/memorial-qr-codes-tombstones/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  pricing: {
    path: "/pricing",
    title: "Memorial Keepsake Pricing | MemorialsQR",
    description: `The digital memorial page is ${digital} once with ${years} years of hosting. Metal QR plaques are ${plaque} and on the waitlist. No recurring fees.`,
    file: "app/pricing/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  blog: {
    path: "/blog",
    title: "Memorial Guides | MemorialsQR",
    description: "Guides for an online memorial page, a pet memorial page, and a QR code memorial you can share.",
    file: "app/blog/page.tsx",
    changeFrequency: "weekly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  howItWorks: {
    path: "/how-it-works",
    title: "How a Memorial Page Works | MemorialsQR",
    description: `Order a QR memorial keepsake, build the memorial page, and share it. ${years} years of hosting included with every keepsake.`,
    file: "app/how-it-works/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  faq: {
    path: "/faq",
    title: "Memorial Page FAQ | MemorialsQR",
    description: `Answers about QR memorial keepsakes, the ${years} years of included hosting, and the ${concierge} concierge memorial service.`,
    file: "app/faq/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  contact: {
    path: "/contact",
    title: "Contact MemorialsQR Support",
    description: "Email support@memorialsqr.com about an online memorial page. MemorialsQR is based in Hanceville, Alabama.",
    file: "app/contact/page.tsx",
    changeFrequency: "monthly",
    priority: 0.6,
    index: true,
    inSitemap: true,
  },
  ourStory: {
    path: "/our-story",
    title: "Our Story | MemorialsQR",
    description: "Cole Collins started MemorialsQR after a digital memorial for his grandmother, Glenda Jane Kelso.",
    file: "app/our-story/page.tsx",
    changeFrequency: "monthly",
    priority: 0.6,
    index: true,
    inSitemap: true,
  },
  humanMemorials: {
    path: "/human-memorials",
    title: "Digital Memorial for a Loved One",
    description: `A QR memorial keepsake and online memorial page for a parent, grandparent, or friend. ${years} years of hosting included.`,
    file: "app/human-memorials/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  petMemorials: {
    path: "/pet-memorials",
    title: `Pet QR Memorial from ${digital} | MemorialsQR`,
    description: `A pet memorial QR code is ${digital}. The pet QR memorial plaque is ${plaque} and is not for sale yet. ${years} years of hosting included. Order the digital page today.`,
    file: "app/pet-memorials/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  terms: {
    path: "/terms-of-service",
    title: "Terms of Service | MemorialsQR",
    description: `Terms for MemorialsQR keepsakes, the ${years} years of included memorial page hosting, and the concierge memorial service.`,
    file: "app/terms-of-service/page.tsx",
    changeFrequency: "yearly",
    priority: 0.3,
    index: true,
    inSitemap: true,
  },
  privacy: {
    path: "/privacy-policy",
    title: "Privacy Policy | MemorialsQR",
    description: "How MemorialsQR collects and protects information for online memorial pages, accounts, and payments.",
    file: "app/privacy-policy/page.tsx",
    changeFrequency: "yearly",
    priority: 0.3,
    index: true,
    inSitemap: true,
  },
  concierge: {
    path: "/concierge",
    title: "Concierge Memorial Service | MemorialsQR",
    description: `We build the online memorial page for you. Concierge memorial service is ${concierge}. Nothing is shipped.`,
    file: "app/concierge/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  about: {
    path: "/about",
    title: "About MemorialsQR",
    description: `MemorialsQR, based in Hanceville, Alabama, sells QR memorial keepsakes. Each includes ${years} years of memorial page hosting.`,
    file: "app/about/page.tsx",
    changeFrequency: "monthly",
    priority: 0.6,
    index: true,
    inSitemap: true,
  },
  browse: {
    path: "/browse-memorials",
    title: "Browse Memorial Pages | MemorialsQR",
    description: "Browse public online memorial pages, including the Glenda Jane Kelso memorial that inspired MemorialsQR.",
    file: "app/browse-memorials/page.tsx",
    changeFrequency: "weekly",
    priority: 0.6,
    index: true,
    inSitemap: true,
  },
  createMemorial: {
    path: "/create-memorial",
    title: "Create a Memorial Page | MemorialsQR",
    description: `Set up the online memorial page for your QR keepsake with photos, stories, and messages.`,
    file: "app/create-memorial/page.tsx",
    changeFrequency: "monthly",
    priority: 0.4,
    index: false,
    inSitemap: false,
  },
  qrGenerator: {
    path: "/qr-generator",
    title: "QR Code Memorial Generator | MemorialsQR",
    description: "Make a QR code memorial that opens an online memorial page. Download and share it. Nothing is shipped.",
    file: "app/qr-generator/page.tsx",
    changeFrequency: "monthly",
    priority: 0.6,
    index: true,
    inSitemap: true,
  },
  help: {
    path: "/help",
    title: "Memorial Page Help | MemorialsQR",
    description: `Help with QR memorial keepsakes, memorial pages, the ${years} years of included hosting, and the concierge service.`,
    file: "app/help/page.tsx",
    changeFrequency: "monthly",
    priority: 0.5,
    index: true,
    inSitemap: true,
  },
  cookies: {
    path: "/cookies",
    title: "Cookie Policy | MemorialsQR",
    description: "How MemorialsQR uses cookies and browser storage for sign-in, checkout, and basic site preferences.",
    file: "app/cookies/page.tsx",
    changeFrequency: "yearly",
    priority: 0.2,
    index: true,
    inSitemap: true,
  },
  security: {
    path: "/security",
    title: "Security and Trust | MemorialsQR",
    description: "How MemorialsQR protects memorial pages, accounts, and payments for families in the United States.",
    file: "app/security/page.tsx",
    changeFrequency: "yearly",
    priority: 0.3,
    index: true,
    inSitemap: true,
  },
  programs: {
    path: "/programs",
    title: "Memorial Website Features | MemorialsQR",
    description: `Photos, stories, guest messages, and a QR code memorial on one memorial website. ${years} years of hosting with every keepsake.`,
    file: "app/programs/page.tsx",
    changeFrequency: "monthly",
    priority: 0.5,
    index: true,
    inSitemap: true,
  },
  glenda: {
    path: "/memorial/glenda-kelso",
    title: "Glenda Jane Kelso Memorial | MemorialsQR",
    description: "Public online memorial page for Glenda Jane Kelso, July 27, 1952 to August 27, 2025.",
    file: "app/memorial/glenda-kelso/page.tsx",
    changeFrequency: "monthly",
    priority: 0.6,
    index: true,
    inSitemap: true,
  },
  headstoneQr: {
    path: "/qr-code-for-headstone",
    title: "QR Code for a Headstone | MemorialsQR",
    description: `A QR code for a headstone opens photos and stories. Order the page and a printable code today. The metal plaque is coming soon.`,
    file: "app/qr-code-for-headstone/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  plaqueQr: {
    path: "/memorial-qr-code-plaque",
    title: "Memorial QR Code Plaque | MemorialsQR",
    description: `A QR code memorial plaque is coming soon. Order the page it opens, and a QR code you can print, today. Nothing is shipped.`,
    file: "app/memorial-qr-code-plaque/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  urnQr: {
    path: cremationQrPages.urn.path,
    title: cremationQrPages.urn.title,
    description: cremationQrPages.urn.description,
    file: "app/qr-code-for-urn/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  petQr: {
    path: "/pet-memorial-qr-code",
    title: `Pet QR Plaque, ${plaque} | MemorialsQR`,
    description: `The pet memorial QR plaque is ${plaque} and is not for sale yet. The waitlist does not charge a card. A separate page includes ${years} years of hosting.`,
    file: "app/pet-memorial-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  programQr: {
    path: "/funeral-program-qr-code",
    title: "Funeral Program QR Code | MemorialsQR",
    description: `A funeral program QR code lets guests open the memorial page during the service. The page and code are ${digital} once, with ${years} years of hosting.`,
    file: "app/funeral-program-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  digitalPage: {
    path: "/digital-memorial-page",
    title: "Digital Memorial Page | MemorialsQR",
    description: `A digital memorial page holds photos, stories, and messages, with a QR code you can print. ${digital} once, ${years} years of hosting included.`,
    file: "app/digital-memorial-page/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  funeralHomes: {
    path: "/funeral-homes",
    title: "Funeral Home Partners | MemorialsQR",
    description: "Funeral homes can ask about offering MemorialsQR keepsakes to families. Tell us about your funeral home and we will reply by email.",
    file: "app/funeral-homes/page.tsx",
    changeFrequency: "monthly",
    priority: 0.6,
    index: true,
    inSitemap: true,
  },
  sympathyGifts: {
    path: "/sympathy-gift-ideas",
    title: "Sympathy Gift Ideas | MemorialsQR",
    description: `Sympathy gift ideas besides flowers: a digital memorial page and a QR code you can print or share. ${digital} once, hosting included. Nothing is shipped.`,
    file: "app/sympathy-gift-ideas/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  motherGift: {
    path: "/memorial-gift-loss-of-mother",
    title: "Memorial Gift for a Mother | MemorialsQR",
    description: `A gift after losing a mother: a digital memorial page for her stories and recipes. ${digital} once, hosting included. Nothing is shipped.`,
    file: "app/memorial-gift-loss-of-mother/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  fatherGift: {
    path: "/memorial-gift-loss-of-father",
    title: "Memorial Gift for a Father | MemorialsQR",
    description: `A gift after losing a father: a memorial page for the shop, the driveway, and his stories. ${digital} once, hosting included. Nothing ships.`,
    file: "app/memorial-gift-loss-of-father/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  petGift: {
    path: "/memorial-gift-loss-of-pet",
    title: "Memorial Gift for a Pet | MemorialsQR",
    description: `A gift for the person grieving a pet: a digital memorial page, not a collar tag. ${digital} once, hosting included. Nothing is shipped.`,
    file: "app/memorial-gift-loss-of-pet/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  personalizedGift: {
    path: "/personalized-memorial-gift",
    title: "Personalized Memorial Gift | MemorialsQR",
    description: `A personalized memorial gift: a page with their name and dates, plus a QR code you can print. ${digital} once. Nothing is shipped.`,
    file: "app/personalized-memorial-gift/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  friendGift: {
    path: "/remembrance-gift-for-a-friend",
    title: "Remembrance Gift for a Friend | MemorialsQR",
    description: `A remembrance gift for a grieving friend: a digital memorial page they can fill later. ${digital} once. Nothing is shipped.`,
    file: "app/remembrance-gift-for-a-friend/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  christmasMemorialIdeas: {
    path: christmasMemorial.path,
    title: christmasMemorial.title,
    description: christmasMemorial.description,
    file: "app/christmas-memorial-ideas/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  obituaryTemplate: {
    path: obituaryPage.path,
    title: obituaryPage.title,
    description: obituaryPage.description,
    file: "app/obituary-template/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  eulogyTemplate: {
    path: eulogyPage.path,
    title: eulogyPage.title,
    description: eulogyPage.description,
    file: "app/eulogy-template/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  guides: {
    path: "/guides",
    title: "Memorial QR Guides | MemorialsQR",
    description:
      "Guides for a headstone QR, a grave marker, a cemetery visit, and a memorial page the family can share.",
    file: "app/guides/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  gifts: {
    path: "/gifts",
    title: "Sympathy & Memorial Gifts That Open a Page | MemorialsQR",
    description:
      "Sympathy and remembrance gifts that open a memorial page. The QR plaque is a one-time purchase with hosting included.",
    file: "app/gifts/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  graveMarker: {
    path: longTailPages.graveMarker.path,
    title: longTailPages.graveMarker.title,
    description: longTailPages.graveMarker.description,
    file: "app/grave-marker-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  photoVideo: {
    path: longTailPages.photoVideo.path,
    title: longTailPages.photoVideo.title,
    description: longTailPages.photoVideo.description,
    file: "app/memorial-plaque-with-photo-and-video/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  celebration: {
    path: longTailPages.celebration.path,
    title: longTailPages.celebration.title,
    description: longTailPages.celebration.description,
    file: "app/celebration-of-life-keepsake/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  columbarium: {
    path: cremationQrPages.columbarium.path,
    title: cremationQrPages.columbarium.title,
    description: cremationQrPages.columbarium.description,
    file: "app/qr-code-for-a-columbarium/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  spouse: {
    path: longTailPages.spouse.path,
    title: longTailPages.spouse.title,
    description: longTailPages.spouse.description,
    file: "app/memorial-qr-for-a-spouse/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  bench: {
    path: longTailPages.bench.path,
    title: longTailPages.bench.title,
    description: longTailPages.bench.description,
    file: "app/memorial-bench-plaque-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  displayAtHome: {
    path: longTailPages.home.path,
    title: longTailPages.home.title,
    description: longTailPages.home.description,
    file: "app/memorial-display-at-home/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  sibling: {
    path: longTailPages.sibling.path,
    title: longTailPages.sibling.title,
    description: longTailPages.sibling.description,
    file: "app/memorial-qr-for-a-sibling/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  grandparents: {
    path: longTailPages.grandparents.path,
    title: longTailPages.grandparents.title,
    description: longTailPages.grandparents.description,
    file: "app/memorial-qr-for-grandparents/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  cemetery: {
    path: longTailPages.cemetery.path,
    title: longTailPages.cemetery.title,
    description: longTailPages.cemetery.description,
    file: "app/cemetery-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  farAway: {
    path: longTailPages.farAway.path,
    title: longTailPages.farAway.title,
    description: longTailPages.farAway.description,
    file: "app/memorial-page-for-family-far-away/page.tsx",
    changeFrequency: "monthly",
    priority: 0.7,
    index: true,
    inSitemap: true,
  },
  onlineMemorialQr: {
    path: digitalLandingPages.onlineQr.path,
    title: digitalLandingPages.onlineQr.title,
    description: digitalLandingPages.onlineQr.description,
    file: "app/online-memorial-with-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  digitalMemorialGift: {
    path: digitalLandingPages.pageGift.path,
    title: digitalLandingPages.pageGift.title,
    description: digitalLandingPages.pageGift.description,
    file: "app/digital-memorial-page-gift/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  sympathyMemorialQr: {
    path: digitalLandingPages.sympathy.path,
    title: digitalLandingPages.sympathy.title,
    description: digitalLandingPages.sympathy.description,
    file: "app/sympathy-memorial-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  createMemorialQrOnline: {
    path: digitalLandingPages.createOnline.path,
    title: digitalLandingPages.createOnline.title,
    description: digitalLandingPages.createOnline.description,
    file: "app/create-memorial-qr-code-online/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  petDigitalMemorialQr: {
    path: digitalLandingPages.pet.path,
    title: digitalLandingPages.pet.title,
    description: digitalLandingPages.pet.description,
    file: "app/pet-digital-memorial-qr/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  dogMemorialQr: {
    path: digitalLandingPages.dog.path,
    title: digitalLandingPages.dog.title,
    description: digitalLandingPages.dog.description,
    file: "app/dog-memorial-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  catMemorialQr: {
    path: digitalLandingPages.cat.path,
    title: digitalLandingPages.cat.title,
    description: digitalLandingPages.cat.description,
    file: "app/cat-memorial-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  petMemorialQrTag: {
    path: digitalLandingPages.tag.path,
    title: digitalLandingPages.tag.title,
    description: digitalLandingPages.tag.description,
    file: "app/pet-memorial-qr-tag/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  printableMemorialQr: {
    path: digitalLandingPages.printable.path,
    title: digitalLandingPages.printable.title,
    description: digitalLandingPages.printable.description,
    file: "app/printable-memorial-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  adPlaqueGift: {
    path: adLandingPages.plaqueGift.path,
    title: adLandingPages.plaqueGift.title,
    description: adLandingPages.plaqueGift.description,
    file: "app/ads/memorial-qr-plaque-gift/page.tsx",
    changeFrequency: "monthly",
    priority: 0.1,
    index: false,
    inSitemap: false,
  },
  adPetPlaque: {
    path: adLandingPages.petPlaque.path,
    title: adLandingPages.petPlaque.title,
    description: adLandingPages.petPlaque.description,
    file: "app/ads/pet-memorial-qr-plaque/page.tsx",
    changeFrequency: "monthly",
    priority: 0.1,
    index: false,
    inSitemap: false,
  },
  adPartner: {
    path: adLandingPages.partner.path,
    title: adLandingPages.partner.title,
    description: adLandingPages.partner.description,
    file: "app/ads/funeral-home-partner/page.tsx",
    changeFrequency: "monthly",
    priority: 0.1,
    index: false,
    inSitemap: false,
  },
  sympathyGiftMother: {
    path: sympathyGiftPages.mother.path,
    title: sympathyGiftPages.mother.title,
    description: sympathyGiftPages.mother.description,
    file: "app/sympathy-gift-loss-of-mother/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  sympathyGiftFather: {
    path: sympathyGiftPages.father.path,
    title: sympathyGiftPages.father.title,
    description: sympathyGiftPages.father.description,
    file: "app/sympathy-gift-loss-of-father/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  petLossSympathyGift: {
    path: sympathyGiftPages.pet.path,
    title: sympathyGiftPages.pet.title,
    description: sympathyGiftPages.pet.description,
    file: "app/pet-loss-sympathy-gift/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  longDistanceSympathyGift: {
    path: sympathyGiftPages.distance.path,
    title: sympathyGiftPages.distance.title,
    description: sympathyGiftPages.distance.description,
    file: "app/long-distance-sympathy-gift/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  coworkerSympathyGift: {
    path: sympathyGiftPages.coworker.path,
    title: sympathyGiftPages.coworker.title,
    description: sympathyGiftPages.coworker.description,
    file: "app/coworker-sympathy-gift/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  headstoneQrPrint: {
    path: graveQrPages.headstone.path,
    title: graveQrPages.headstone.title,
    description: graveQrPages.headstone.description,
    file: "app/headstone-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  graveMarkerQrOrder: {
    path: graveQrPages.graveMarker.path,
    title: graveQrPages.graveMarker.title,
    description: graveQrPages.graveMarker.description,
    file: "app/qr-code-for-grave-marker/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  cemeteryQrPrint: {
    path: graveQrPages.cemetery.path,
    title: graveQrPages.cemetery.title,
    description: graveQrPages.cemetery.description,
    file: "app/cemetery-memorial-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  qrCodeMemorialPlaque: {
    path: graveQrPages.plaque.path,
    title: graveQrPages.plaque.title,
    description: graveQrPages.plaque.description,
    file: "app/qr-code-memorial-plaque/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  cremationMemorialQr: {
    path: cremationQrPages.cremation.path,
    title: cremationQrPages.cremation.title,
    description: cremationQrPages.cremation.description,
    file: "app/cremation-memorial-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
  ashesMemorialQr: {
    path: cremationQrPages.ashes.path,
    title: cremationQrPages.ashes.title,
    description: cremationQrPages.ashes.description,
    file: "app/ashes-memorial-qr-code/page.tsx",
    changeFrequency: "monthly",
    priority: 0.8,
    index: true,
    inSitemap: true,
  },
} as const satisfies Record<string, SeoPage>

for (const page of Object.values(publicPages)) {
  assertMetadataLength(page.title, page.description, page.path)
}

export function assertMetadataLength(title: string, description: string, path: string) {
  if (title.length > 60) {
    throw new Error(`Title for ${path} is ${title.length} characters: ${title}`)
  }
  if (description.length > 155) {
    throw new Error(`Description for ${path} is ${description.length} characters: ${description}`)
  }
  if (title.length === 0 || description.length === 0) {
    throw new Error(`Missing title or description for ${path}`)
  }
}

const DEFAULT_SOCIAL_IMAGE_ALT = "MemorialsQR — Online memorial pages for photos, videos, and stories"

/**
 * Paths whose folder has its own opengraph-image.tsx / twitter-image.tsx. A page-level
 * openGraph.images would replace those, so these pages point at their own image routes.
 * Keep in sync when adding an image file (scripts/social-images.test.ts checks it).
 */
export const PAGES_WITH_OWN_SOCIAL_IMAGE = new Set<string>([
  "/ashes-memorial-qr-code",
  "/cat-memorial-qr-code",
  "/celebration-of-life-keepsake",
  "/cemetery-memorial-qr-code",
  "/cemetery-qr-code",
  "/christmas-memorial-ideas",
  "/coworker-sympathy-gift",
  "/create-memorial-qr-code-online",
  "/cremation-memorial-qr-code",
  "/digital-memorial-page-gift",
  "/digital-memorial-page",
  "/dog-memorial-qr-code",
  "/funeral-homes",
  "/funeral-program-qr-code",
  "/grave-marker-qr-code",
  "/headstone-qr-code",
  "/long-distance-sympathy-gift",
  "/memorial-gift-loss-of-father",
  "/memorial-gift-loss-of-mother",
  "/memorial-gift-loss-of-pet",
  "/memorial-page-for-family-far-away",
  "/memorial-plaque-with-photo-and-video",
  "/memorial-qr-code-plaque",
  "/memorial-qr-for-a-spouse",
  "/memorial-qr-for-grandparents",
  "/obituary-template",
  "/eulogy-template",
  "/online-memorial-with-qr-code",
  "/personalized-memorial-gift",
  "/pet-digital-memorial-qr",
  "/pet-loss-sympathy-gift",
  "/pet-memorial-qr-code",
  "/pet-memorial-qr-tag",
  "/printable-memorial-qr-code",
  "/qr-code-for-a-columbarium",
  "/qr-code-for-grave-marker",
  "/qr-code-for-headstone",
  "/qr-code-for-urn",
  "/qr-code-memorial-plaque",
  "/remembrance-gift-for-a-friend",
  "/sympathy-gift-ideas",
  "/sympathy-gift-loss-of-father",
  "/sympathy-gift-loss-of-mother",
  "/sympathy-memorial-qr-code",
])

/** Dynamic folders with their own image files, e.g. app/store/[id]/opengraph-image.tsx. */
const DYNAMIC_PREFIXES_WITH_OWN_SOCIAL_IMAGE = ["/store/"]

function socialImagePaths(path: string) {
  const ownDynamic = DYNAMIC_PREFIXES_WITH_OWN_SOCIAL_IMAGE.some(
    (prefix) => path.startsWith(prefix) && !path.slice(prefix.length).includes("/") && path.length > prefix.length,
  )
  const base = PAGES_WITH_OWN_SOCIAL_IMAGE.has(path) || ownDynamic ? path : ""
  return { og: `${base}/opengraph-image`, twitter: `${base}/twitter-image` }
}

type PageMetadataInput = {
  title: string
  description: string
  path: string
  index?: boolean
  ogType?: "website" | "article"
}

export function pageMetadata({
  title,
  description,
  path,
  index = true,
  ogType = "website",
}: PageMetadataInput): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`
  const robots = index
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large" as const,
          "max-snippet": -1,
        },
      }
    : {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      }

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: ogType,
      // A page-level openGraph object replaces the root one, so pages without their own
      // opengraph-image file would otherwise share no image at all.
      images: [{ url: socialImagePaths(path).og, width: 1200, height: 630, alt: DEFAULT_SOCIAL_IMAGE_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImagePaths(path).twitter],
    },
    robots,
  }
}
