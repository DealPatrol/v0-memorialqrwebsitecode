import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { buildEulogy, eulogyPage, readingMinutes, type EulogyInput } from "../lib/eulogy"
import { buildLlmsTxt } from "../lib/llms"
import { publicPages } from "../lib/seo"

const base: EulogyInput = {
  speakerName: "Karen Lowery",
  relationship: "mother",
  personName: "Mom",
  openingMemory: "Saturday mornings in her kitchen",
  qualities: "patient - she taught second grade for 31 years\nstubborn: she grew tomatoes every summer",
  loved: "her church and a good crossword",
  taught: "that you show up for people",
  goodbye: "Mom, thank you",
}

describe("eulogy writer", () => {
  it("writes the parts in order from the speaker's words", () => {
    const { full, minutes, words } = buildEulogy(base)
    assert.match(full, /^My name is Karen Lowery, and Mom was my mother\./)
    const order = ["When I think of Mom, I think of Saturday mornings in her kitchen.", "Mom was patient. She taught second grade for 31 years.", "Mom was stubborn. She grew tomatoes every summer.", "They loved her church", "They taught me that you show up", "Mom, thank you."]
    let last = -1
    for (const piece of order) {
      const at = full.indexOf(piece)
      assert.ok(at > last, piece + " out of order")
      last = at
    }
    assert.ok(words > 30 && minutes >= 0.5)
  })

  it("uses placeholders, not invented details, when fields are empty", () => {
    const empty = buildEulogy({ speakerName: "", relationship: "", personName: "", openingMemory: "", qualities: "", loved: "", taught: "", goodbye: "" })
    assert.equal(empty.full, "I am here to remember [their name].\n\nWhen I think of [their name], I think of [one specific memory].\n\n[their name], thank you. We will miss you.")
    assert.doesNotMatch(empty.full, /\d/)
  })

  it("keeps the speaker's punctuation and capitals", () => {
    const { full } = buildEulogy({ ...base, openingMemory: "Sunday dinners with Grandpa Joe!", qualities: "faithful - she read John 3:16 every night - out loud" })
    assert.match(full, /I think of Sunday dinners with Grandpa Joe\./)
    assert.match(full, /Mom was faithful\. She read John 3:16 every night - out loud\./)
  })

  it("estimates reading time at 130 words a minute", () => {
    assert.equal(readingMinutes(Array(520).fill("word").join(" ")), 4)
    assert.equal(readingMinutes(""), 0)
  })

  it("keeps SEO, llms.txt and honesty rules", () => {
    assert.equal(publicPages.eulogyTemplate.path, "/eulogy-template")
    assert.ok(eulogyPage.title.length <= 60)
    assert.ok(eulogyPage.description.length <= 155, String(eulogyPage.description.length))
    assert.match(eulogyPage.exampleNote, /made up/)
    const ai = eulogyPage.faqs.find((faq) => /AI/.test(faq.question))
    assert.ok(ai && /^No\./.test(ai.answer))
    assert.match(buildLlmsTxt({}), /\/eulogy-template\)/)
  })
})
