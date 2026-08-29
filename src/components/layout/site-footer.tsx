import Link from "next/link"

import type { Locale, PortfolioContent } from "@/content"
import { Separator } from "@/components/ui/separator"
import { localizePath } from "@/lib/locale"

type SiteFooterProps = {
  locale: Locale
  content: PortfolioContent
}

export function SiteFooter({ locale, content }: SiteFooterProps) {
  const { profile } = content

  return (
    <footer className="container py-10">
      <Separator />
      <div className="grid gap-8 py-10 md:grid-cols-12">
        <div className="flex flex-col gap-2 md:col-span-5">
          <p className="font-display text-xl font-semibold">{profile.name}</p>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            {profile.availability}
          </p>
        </div>
        <div className="flex flex-col gap-3 md:col-span-3">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {content.contact.eyebrow}
          </p>
          <Link className="text-sm hover:underline" href={`mailto:${profile.email}`}>
            {profile.email}
          </Link>
          <Link className="text-sm hover:underline" href={localizePath("/contact", locale)}>
            {content.contact.title}
          </Link>
        </div>
        <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {profile.location}
          </p>
          <div className="flex flex-wrap gap-4 md:justify-end">
            {profile.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm hover:underline"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        © 2026 {profile.name} · {profile.role}
      </p>
    </footer>
  )
}
