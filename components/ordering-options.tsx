import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  ORDERING_OPTIONS,
  ORDERING_OPTIONS_HEADING,
  ORDERING_OPTIONS_INTRO,
  ORDERING_OPTIONS_NOTE,
} from "@/lib/ordering-options"
import { formatUsd } from "@/lib/site"

/** Side-by-side prices for the self-serve page and the concierge service. Server component. */
export function OrderingOptions({ className = "" }: { className?: string }) {
  return (
    <section aria-labelledby="ordering-options-heading" className={className}>
      <div className="mx-auto max-w-4xl text-center">
        <h2 id="ordering-options-heading" className="mb-2 text-2xl font-semibold text-foreground">
          {ORDERING_OPTIONS_HEADING}
        </h2>
        <p className="mb-6 text-muted-foreground">{ORDERING_OPTIONS_INTRO}</p>
      </div>
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {ORDERING_OPTIONS.map((option) => (
          <Card key={option.key} data-ordering-option={option.key}>
            <CardContent className="flex h-full flex-col space-y-4 p-6">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{option.label}</p>
                <h3 className="text-xl font-semibold text-foreground">{option.name}</h3>
                <p className="mt-1 text-3xl font-bold text-foreground">{formatUsd(option.price)}</p>
                <p className="text-sm text-muted-foreground">One-time payment</p>
              </div>
              <p className="text-sm text-muted-foreground">{option.summary}</p>
              <ul className="space-y-2">
                {option.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-2 pt-2">
                <Button asChild size="lg" className="w-full">
                  <Link href={option.cta.href}>{option.cta.label}</Link>
                </Button>
                {option.secondaryCta ? (
                  <Button asChild size="lg" variant="outline" className="w-full">
                    <Link href={option.secondaryCta.href}>{option.secondaryCta.label}</Link>
                  </Button>
                ) : null}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-4xl text-center text-sm text-muted-foreground">{ORDERING_OPTIONS_NOTE}</p>
    </section>
  )
}
