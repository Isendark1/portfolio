"use client"

import { LoaderIcon } from "lucide-react"
import { useEffect, useState, type FormEvent } from "react"

import type { ContactContent, ContactIntent, Locale } from "@/content"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { submitContact, type ContactResult } from "@/lib/contact"

type ContactFormProps = {
  locale: Locale
  copy: ContactContent
  endpoint: string
  fetchImpl?: (input: string, init?: RequestInit) => Promise<{ ok: boolean }>
  defaultIntent?: ContactIntent
}

type FormState = {
  name: string
  email: string
  organisation: string
  message: string
  intent: ContactIntent
}

const emptyState: FormState = {
  name: "",
  email: "",
  organisation: "",
  message: "",
  intent: "permanent",
}

export function ContactForm({
  copy,
  endpoint,
  fetchImpl,
  defaultIntent = "permanent",
}: ContactFormProps) {
  const [form, setForm] = useState<FormState>({ ...emptyState, intent: defaultIntent })
  const [pending, setPending] = useState(false)
  const [result, setResult] = useState<ContactResult | null>(null)

  useEffect(() => {
    const intent = new URLSearchParams(window.location.search).get("intent")
    if (intent === "permanent" || intent === "freelance") {
      setForm((current) => ({ ...current, intent }))
    }
  }, [])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setResult(null)

    const nextResult = await submitContact(form, endpoint, fetchImpl)

    setResult(nextResult)
    setPending(false)

    if (nextResult.ok) {
      setForm({ ...emptyState, intent: defaultIntent })
    }
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={onSubmit} noValidate={false}>
      <fieldset
        role="radiogroup"
        aria-labelledby="contact-intent-legend"
        className="flex flex-col gap-3 border border-border p-4"
      >
        <legend id="contact-intent-legend" className="px-1 font-medium">
          {copy.intentLegend}
        </legend>
        {(Object.keys(copy.intents) as ContactIntent[]).map((intent) => (
          <label key={intent} className="flex min-h-11 items-center gap-3">
            <input
              type="radio"
              name="intent"
              value={intent}
              checked={form.intent === intent}
              onChange={() => setForm((current) => ({ ...current, intent }))}
              className="size-4 accent-[hsl(var(--accent))]"
            />
            <span>{copy.intents[intent]}</span>
          </label>
        ))}
      </fieldset>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-name">{copy.fields.name}</Label>
        <Input
          id="contact-name"
          name="name"
          value={form.name}
          autoComplete="name"
          required
          className="min-h-11"
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-email">{copy.fields.email}</Label>
        <Input
          id="contact-email"
          name="email"
          type="email"
          value={form.email}
          autoComplete="email"
          required
          className="min-h-11"
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-organisation">{copy.fields.organisation}</Label>
        <Input
          id="contact-organisation"
          name="organisation"
          value={form.organisation}
          autoComplete="organization"
          className="min-h-11"
          onChange={(event) =>
            setForm((current) => ({ ...current, organisation: event.target.value }))
          }
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-message">{copy.fields.message}</Label>
        <Textarea
          id="contact-message"
          name="message"
          value={form.message}
          required
          rows={6}
          onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
        />
      </div>

      {result && !result.ok ? (
        <p role="alert" className="text-sm text-destructive">
          {copy.messages[result.reason]}
        </p>
      ) : null}

      {result?.ok ? (
        <p role="status" className="text-sm">
          {copy.messages.success}
        </p>
      ) : null}

      <Button type="submit" disabled={pending}>
        {pending ? (
          <>
            <LoaderIcon data-icon="inline-start" className="animate-spin" />
            {copy.fields.submitting}
          </>
        ) : (
          copy.fields.submit
        )}
      </Button>
    </form>
  )
}
