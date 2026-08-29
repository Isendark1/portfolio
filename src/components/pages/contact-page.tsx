import type { Locale, PortfolioContent } from "@/content"
import { ContactForm } from "@/components/contact/contact-form"

import { PageIntro } from "./page-intro"

type ContactPageProps = {
  locale: Locale
  content: PortfolioContent
  endpoint: string
}

export function ContactPage({ locale, content, endpoint }: ContactPageProps) {
  const linkedIn = content.profile.links.find((link) => link.label === "LinkedIn")

  return (
    <div className="flex flex-col">
      <PageIntro
        eyebrow={content.contact.eyebrow}
        title={content.contact.title}
        introduction={content.contact.introduction}
      />
      <section className="container grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <ContactForm locale={locale} copy={content.contact} endpoint={endpoint} />
        </div>
        <aside className="flex flex-col gap-4 lg:col-span-5">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            {content.contact.directTitle}
          </h2>
          <p className="leading-7 text-muted-foreground">
            {content.contact.directIntroduction}
          </p>
          <a href={`mailto:${content.profile.email}`} className="hover:underline">
            {content.profile.email}
          </a>
          {linkedIn ? (
            <a href={linkedIn.href} target="_blank" rel="noreferrer" className="hover:underline">
              {linkedIn.label}
            </a>
          ) : null}
        </aside>
      </section>
    </div>
  )
}
