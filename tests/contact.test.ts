import { describe, expect, it, vi } from "vitest"

import { submitContact } from "@/lib/contact"

const input = {
  name: "Alex Recruiter",
  email: "alex@example.com",
  organisation: "Example",
  message: "We would like to talk.",
  intent: "permanent" as const,
}

describe("submitContact", () => {
  it("returns a configuration failure when the endpoint is missing", async () => {
    const fetchImpl = vi.fn()

    await expect(submitContact(input, "", fetchImpl)).resolves.toEqual({
      ok: false,
      reason: "configuration",
    })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it("returns a provider failure for a non-2xx response", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: false, status: 500 })

    await expect(submitContact(input, "https://form.test/submit", fetchImpl)).resolves.toEqual({
      ok: false,
      reason: "provider",
    })
  })

  it("returns a network failure when fetch throws", async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new Error("offline"))

    await expect(submitContact(input, "https://form.test/submit", fetchImpl)).resolves.toEqual({
      ok: false,
      reason: "network",
    })
  })

  it("returns ok only for a confirmed 2xx response", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, status: 200 })

    await expect(submitContact(input, "https://form.test/submit", fetchImpl)).resolves.toEqual({
      ok: true,
    })
    expect(fetchImpl).toHaveBeenCalledWith("https://form.test/submit", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    })
  })
})
