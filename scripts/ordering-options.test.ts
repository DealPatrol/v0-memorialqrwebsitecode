import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { getCheckoutProduct, DIGITAL_MEMORIAL_PRODUCT } from "../lib/catalog"
import { priceCart } from "../lib/checkout-pricing"
import { ORDERING_OPTIONS, CONCIERGE_CHECKOUT_PATH } from "../lib/ordering-options"

describe("ordering options (digital page vs concierge)", () => {
  it("shows the same prices checkout charges", () => {
    const self = ORDERING_OPTIONS.find((o) => o.key === "self")!
    const concierge = ORDERING_OPTIONS.find((o) => o.key === "concierge")!
    assert.equal(self.price, DIGITAL_MEMORIAL_PRODUCT.price)
    assert.equal(concierge.price, getCheckoutProduct("concierge-digital")!.price)
    assert.equal(self.price, 24.99)
    assert.equal(concierge.price, 299.99)
  })

  it("buy links load a product the server will actually charge", () => {
    for (const option of ORDERING_OPTIONS) {
      const productId = new URL(option.cta.href, "https://memorialsqr.com").searchParams.get("product")!
      const priced = priceCart([{ id: productId, quantity: 1 }])
      assert.ok(priced, `${productId} must be a sellable checkout product`)
      assert.equal(priced!.amountCents, Math.round(option.price * 100))
    }
    assert.match(CONCIERGE_CHECKOUT_PATH, /^\/checkout\/simple\?product=concierge-digital$/)
  })

  it("makes no shipping, turnaround, result or review claims", () => {
    const text = JSON.stringify(ORDERING_OPTIONS)
    assert.equal(/\b(hours?|days?|same.day|rush|guarantee|testimonial|reviews? say|\d+ families|rated|stars?)\b/i.test(text.replace(/10 years of hosting/gi, "")), false)
    assert.equal(/plaque|ship(s|ped)? to you|free shipping/i.test(text), false)
  })
})
