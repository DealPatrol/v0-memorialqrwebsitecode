"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { buildEulogy, EULOGY_WORDS_PER_MINUTE, type EulogyInput } from "@/lib/eulogy"

const FIELDS: Array<{ key: keyof EulogyInput; label: string; placeholder: string; long?: boolean }> = [
  { key: "personName", label: "Their name", placeholder: "Mom, or Peggy Ellis" },
  { key: "speakerName", label: "Your name", placeholder: "Karen Lowery" },
  { key: "relationship", label: "They were your…", placeholder: "mother" },
  { key: "openingMemory", label: "One opening memory", placeholder: "Saturday mornings in her kitchen, flour on the counter and the radio on", long: true },
  { key: "qualities", label: "Two or three qualities, one per line: quality - short story", placeholder: "patient - she taught second grade for 31 years\nstubborn - she grew tomatoes every summer, drought or not", long: true },
  { key: "loved", label: "What they loved", placeholder: "her church, her grandchildren and a good crossword" },
  { key: "taught", label: "What they taught you", placeholder: "that you show up for people, even when it is not convenient" },
  { key: "goodbye", label: "Your goodbye (optional)", placeholder: "Mom, thank you. We will keep the radio on" },
]

const EMPTY: EulogyInput = { speakerName: "", relationship: "", personName: "", openingMemory: "", qualities: "", loved: "", taught: "", goodbye: "" }

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => {
        void navigator.clipboard?.writeText(text).then(() => {
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1800)
        })
      }}
    >
      {copied ? "Copied" : label}
    </Button>
  )
}

export function EulogyWriter() {
  const [input, setInput] = useState<EulogyInput>(EMPTY)
  const draft = useMemo(() => buildEulogy(input), [input])
  const set = (key: keyof EulogyInput, value: string) => setInput((prev) => ({ ...prev, [key]: value }))

  return (
    <div className="space-y-6 rounded-lg border border-border bg-background p-4 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((field) => (
          <div key={field.key} className={field.long ? "sm:col-span-2" : undefined}>
            <Label htmlFor={"eulogy-" + field.key}>{field.label}</Label>
            {field.long ? (
              <Textarea id={"eulogy-" + field.key} rows={3} placeholder={field.placeholder} value={input[field.key]} onChange={(e) => set(field.key, e.target.value)} />
            ) : (
              <Input id={"eulogy-" + field.key} placeholder={field.placeholder} value={input[field.key]} onChange={(e) => set(field.key, e.target.value)} />
            )}
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-foreground">Eulogy draft</h3>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {draft.words} words, about {draft.minutes} {draft.minutes === 1 ? "minute" : "minutes"} read aloud at {EULOGY_WORDS_PER_MINUTE} words a minute. Most of the length comes from your stories.
        </p>
        <p className="whitespace-pre-wrap rounded-md border border-border bg-muted/40 p-4 text-foreground">{draft.full}</p>
        <CopyButton text={draft.full} label="Copy the eulogy" />
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-foreground">Short tribute for the memorial page or a post</h3>
        <p className="whitespace-pre-wrap rounded-md border border-border bg-muted/40 p-4 text-foreground">{draft.short}</p>
        <CopyButton text={draft.short} label="Copy the short tribute" />
      </div>
      <p className="text-sm text-muted-foreground">
        This fills a template with what you type. It is not an AI writer, and nothing you type leaves your browser. Read it aloud and change anything that does not sound like you.
      </p>
    </div>
  )
}
