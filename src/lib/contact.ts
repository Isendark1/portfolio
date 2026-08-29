import type { ContactIntent } from "@/content"

export type { ContactIntent }

export type ContactInput = {
  name: string
  email: string
  organisation: string
  message: string
  intent: ContactIntent
}

export type ContactResult =
  | { ok: true }
  | { ok: false; reason: "configuration" | "network" | "provider" }

export async function submitContact(
  input: ContactInput,
  endpoint: string,
  fetchImpl: (
    input: string,
    init?: RequestInit,
  ) => Promise<{ ok: boolean }> = fetch,
): Promise<ContactResult> {
  if (!endpoint.trim()) {
    return { ok: false, reason: "configuration" }
  }

  try {
    const response = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    })

    if (!response.ok) {
      return { ok: false, reason: "provider" }
    }

    return { ok: true }
  } catch {
    return { ok: false, reason: "network" }
  }
}
