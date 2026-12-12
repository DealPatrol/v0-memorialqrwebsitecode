import { DIGITAL_MEMORIAL_PRODUCT } from "@/lib/catalog"
import { HOSTING_INCLUDED_YEARS } from "@/lib/hosting"
import { formatUsd } from "@/lib/site"

const price = formatUsd(DIGITAL_MEMORIAL_PRODUCT.price)
const years = HOSTING_INCLUDED_YEARS

export const EULOGY_PATH = "/eulogy-template"

/** Reading pace the time estimate assumes. A slow, steady speaking pace; the page says it is an estimate. */
export const EULOGY_WORDS_PER_MINUTE = 130

/**
 * /eulogy-template: a fill-in eulogy template and a free eulogy writer that runs in the browser.
 * The writer fills a template from what the speaker types. It is not an AI model and the page says so.
 * Every sentence describes common practice or something MemorialsQR does today.
 */
export const eulogyPage = {
  path: EULOGY_PATH,
  title: "Eulogy Template & Free Eulogy Writer | MemorialsQR",
  description: `A fill-in eulogy template with an example, and a free writer that drafts a eulogy from your memories. Share it on a memorial page for ${price}.`,
  h1: "Eulogy template and free eulogy writer",
  ogTitle: "Eulogy template",
  ogSubtitle: "Your memories, in order. Copy the draft. Read it aloud.",
  answer:
    "A eulogy is a short speech about the person, given at the funeral or memorial service. Most follow five parts: say who you are and how you knew them, share one opening memory, describe two or three qualities with a short story for each, say what they loved and what they taught you, and close with a goodbye. Many families aim for about three to five minutes, which is roughly 400 to 650 words read slowly. The writer below drafts all five parts from what you type and estimates the reading time. Nothing you type leaves your browser.",
  parts: [
    { title: "1. Who you are", body: "One or two sentences: your name and how you knew them. Guests from different parts of their life may not know you." },
    { title: "2. An opening memory", body: "Start with a moment, not a summary. A specific scene (the kitchen on Sunday morning, the truck with the windows down) helps the room picture them." },
    { title: "3. Two or three qualities, each with a story", body: "Pick the things people would recognize. A quality with a short true story says more than a list of virtues." },
    { title: "4. What they loved and what they taught you", body: "Their people, places and habits, and one thing you still carry from them." },
    { title: "5. The goodbye", body: "Speak to them or to the room. Keep it short. Many speakers end by inviting guests to share their own memories, on the memorial page or after the service." },
  ],
  exampleTitle: "A filled-in example (made-up person)",
  example:
    "My name is Karen Lowery, and Peggy Ellis was my mother.\n\nWhen I think of Mom, I think of Saturday mornings in her kitchen, flour on the counter and the radio on, and her telling me the biscuits would not rise if I kept opening the oven.\n\nMom was patient. She taught second grade for 31 years, and she would sit with a child who could not read a word yet as long as it took.\n\nMom was stubborn. She grew tomatoes every summer, drought or not, and she would not hear of buying them at the store.\n\nShe loved her church, her grandchildren and a good crossword. She taught me that you show up for people, even when it is not convenient.\n\nMom, thank you. We will keep the radio on.",
  exampleNote: "Peggy Ellis and her family are made up. The names, places and details are an example only.",
  howTo: {
    name: "How to write a eulogy",
    totalTime: "PT1H",
    steps: [
      { name: "Gather memories", text: "Ask family for one story each. Write down the moments, sayings and habits that keep coming up." },
      { name: "Introduce yourself", text: "Say your name and how you knew them, in one or two sentences." },
      { name: "Open with one memory", text: "Pick a single, specific scene that sounds like them." },
      { name: "Add two or three qualities with a story each", text: "Name the quality, then tell the short story that shows it." },
      { name: "Say what they loved and taught you", text: "Their people, places and habits, and the one thing you carry from them." },
      { name: "Close, then read it aloud", text: "End with a short goodbye. Read it aloud and time it, and print it in a large font for the service." },
    ],
  },
  faqs: [
    {
      question: "How long should a eulogy be?",
      answer: "Many families aim for three to five minutes, roughly 400 to 650 words at a slow, steady pace. Ask the funeral home or officiant how long each speaker has, especially when several people are speaking.",
    },
    {
      question: "What should a eulogy include?",
      answer: "Who you are and how you knew them, an opening memory, two or three qualities with a short story for each, what they loved and what they taught you, and a short goodbye.",
    },
    {
      question: "What is the difference between a eulogy and an obituary?",
      answer: "An obituary is a written notice with the facts: dates, family and service details. A eulogy is a speech at the service about who the person was. Our obituary template covers the written notice.",
    },
    {
      question: "Is it OK to use humor in a eulogy?",
      answer: "Often, yes, if it sounds like them and the family is comfortable with it. A gentle, true story usually lands better than a joke.",
    },
    {
      question: "Does the eulogy writer use AI?",
      answer: "No. It fills a template with the memories you type, in the order eulogies usually follow, and you edit the result. Nothing you type is sent to us or anyone else.",
    },
    {
      question: "Where can we share the eulogy after the service?",
      answer: `On a MemorialsQR memorial page. It is ${price} once with ${years} years of hosting. Paste the eulogy into the biography or a memory, add photos, and share the link or print the QR code on the program so guests who could not attend can read it. Nothing is shipped.`,
    },
  ],
} as const

export type EulogyInput = {
  speakerName: string
  relationship: string
  personName: string
  openingMemory: string
  qualities: string
  loved: string
  taught: string
  goodbye: string
}

function clean(value: string) {
  return value.trim().replace(/\s+/g, " ").replace(/[.]+$/, "")
}

function sentence(value: string) {
  const text = clean(value)
  if (!text) return ""
  const body = `${text.charAt(0).toUpperCase()}${text.slice(1)}`
  return /[!?]$/.test(body) ? body : `${body}.`
}

/** Lower-case the first letter so a typed phrase can follow "I think of". Leaves words like "I" and names alone when the second letter is upper-case. */
function phrase(value: string) {
  const text = clean(value)
  if (!text) return ""
  if (/^I\b/.test(text) || /^[A-Z][A-Z]/.test(text)) return text
  return `${text.charAt(0).toLowerCase()}${text.slice(1)}`
}

export function wordCount(text: string): number {
  const words = text.replace(/\[[^\]]*\]/g, " x ").match(/[A-Za-z0-9’']+/g)
  return words ? words.length : 0
}

/** Minutes to read aloud at EULOGY_WORDS_PER_MINUTE, rounded to the nearest half minute (at least half a minute). */
export function readingMinutes(text: string): number {
  const words = wordCount(text)
  if (!words) return 0
  return Math.max(0.5, Math.round((words / EULOGY_WORDS_PER_MINUTE) * 2) / 2)
}

/** Builds the eulogy and a short tribute for the memorial page from the speaker's own words. Empty fields become placeholders or are left out; nothing is invented. */
export function buildEulogy(input: EulogyInput): { full: string; short: string; words: number; minutes: number } {
  const person = clean(input.personName) || "[their name]"
  const speaker = clean(input.speakerName)
  const relationship = clean(input.relationship)
  const intro = speaker
    ? `My name is ${speaker}${relationship ? `, and ${person} was my ${relationship}` : `, and I am here to remember ${person}`}.`
    : relationship
      ? `${person} was my ${relationship}.`
      : `I am here to remember ${person}.`
  const memory = phrase(input.openingMemory)
  const opening = memory ? `When I think of ${person}, I think of ${memory}.` : `When I think of ${person}, I think of [one specific memory].`
  const qualities = input.qualities
    .split(/\n+/)
    .map((line) => {
      const [quality, ...rest] = line.split(/\s+[-–—:]\s+|:\s*/)
      const q = clean(quality || "")
      const story = clean(rest.join(" "))
      if (!q) return ""
      return story ? `${person} was ${phrase(q)}. ${sentence(story)}` : `${person} was ${phrase(q)}.`
    })
    .filter(Boolean)
  const loved = clean(input.loved)
  const taught = clean(input.taught)
  const lovedTaught = [loved ? `They loved ${phrase(loved)}.` : "", taught ? `They taught me ${phrase(taught)}.` : ""].filter(Boolean).join(" ")
  const goodbye = sentence(input.goodbye) || `${person}, thank you. We will miss you.`
  const full = [intro, opening, ...qualities, lovedTaught, goodbye].filter(Boolean).join("\n\n")
  const short = [
    `Remembering ${person}.`,
    memory ? `I will always think of ${memory}.` : "",
    taught ? `They taught me ${phrase(taught)}.` : "",
    "Please add your own memory to the memorial page: [memorial page link].",
  ]
    .filter(Boolean)
    .join(" ")
  return { full, short, words: wordCount(full), minutes: readingMinutes(full) }
}
