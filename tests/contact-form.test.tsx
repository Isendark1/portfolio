import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { ContactForm } from "@/components/contact/contact-form"
import { getContent } from "@/content"

const copy = getContent("en").contact

describe("contact form", () => {
  it("exposes both intents through a labelled option control", () => {
    render(<ContactForm locale="en" copy={copy} endpoint="https://form.test/submit" />)

    expect(screen.getByRole("radiogroup", { name: copy.intentLegend })).toBeInTheDocument()
    expect(screen.getByRole("radio", { name: copy.intents.permanent })).toBeChecked()
    expect(screen.getByRole("radio", { name: copy.intents.freelance })).toBeInTheDocument()
  })

  it("associates labels with inputs", () => {
    render(<ContactForm locale="en" copy={copy} endpoint="https://form.test/submit" />)

    expect(screen.getByLabelText(copy.fields.name)).toBeInTheDocument()
    expect(screen.getByLabelText(copy.fields.email)).toBeInTheDocument()
    expect(screen.getByLabelText(copy.fields.organisation)).toBeInTheDocument()
    expect(screen.getByLabelText(copy.fields.message)).toBeInTheDocument()
  })

  it("disables submission while pending and alerts on provider failure", async () => {
    const user = userEvent.setup()
    let resolveFetch: (value: { ok: boolean; status: number }) => void = () => undefined
    const fetchImpl = vi.fn(
      () =>
        new Promise<{ ok: boolean; status: number }>((resolve) => {
          resolveFetch = resolve
        }),
    )

    render(
      <ContactForm
        locale="en"
        copy={copy}
        endpoint="https://form.test/submit"
        fetchImpl={fetchImpl}
      />,
    )

    await user.type(screen.getByLabelText(copy.fields.name), "Alex")
    await user.type(screen.getByLabelText(copy.fields.email), "alex@example.com")
    await user.type(screen.getByLabelText(copy.fields.message), "Hello")
    const submit = user.click(screen.getByRole("button", { name: copy.fields.submit }))

    expect(await screen.findByRole("button", { name: copy.fields.submitting })).toBeDisabled()
    resolveFetch({ ok: false, status: 500 })
    await submit

    expect(screen.getByRole("alert")).toHaveTextContent(copy.messages.provider)
  })

  it("clears the form and shows a status message after confirmed success", async () => {
    const user = userEvent.setup()
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, status: 200 })

    render(
      <ContactForm
        locale="en"
        copy={copy}
        endpoint="https://form.test/submit"
        fetchImpl={fetchImpl}
      />,
    )

    await user.type(screen.getByLabelText(copy.fields.name), "Alex")
    await user.type(screen.getByLabelText(copy.fields.email), "alex@example.com")
    await user.type(screen.getByLabelText(copy.fields.message), "Hello")
    await user.click(screen.getByRole("button", { name: copy.fields.submit }))

    expect(await screen.findByRole("status")).toHaveTextContent(copy.messages.success)
    expect(screen.getByLabelText(copy.fields.name)).toHaveValue("")
    expect(screen.getByLabelText(copy.fields.email)).toHaveValue("")
    expect(screen.getByLabelText(copy.fields.message)).toHaveValue("")
  })
})
