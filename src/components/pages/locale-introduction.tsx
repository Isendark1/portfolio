import { getContent, type Locale } from "@/content"

type LocaleIntroductionProps = {
  locale: Locale
}

export function LocaleIntroduction({ locale }: LocaleIntroductionProps) {
  const { profile } = getContent(locale)

  return (
    <section className="container flex min-h-screen flex-col justify-center gap-6 py-24">
      <p className="font-mono text-sm uppercase tracking-[0.16em] text-muted-foreground">
        {profile.role}
      </p>
      <h1 className="max-w-4xl font-display text-5xl font-semibold tracking-tight sm:text-7xl">
        {profile.hero}
      </h1>
      <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
        {profile.introduction}
      </p>
    </section>
  )
}
