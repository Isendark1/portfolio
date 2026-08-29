type PageIntroProps = {
  eyebrow: string
  title: string
  introduction: string
}

export function PageIntro({ eyebrow, title, introduction }: PageIntroProps) {
  return (
    <header className="border-b border-border py-16 lg:py-20">
      <div className="container flex flex-col gap-5">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
          {eyebrow}
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          {title}
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
          {introduction}
        </p>
      </div>
    </header>
  )
}
