import { cn } from "@/lib/utils"

type PageIntroProps = {
  eyebrow: string
  title: string
  introduction: string
  density?: "default" | "compact"
}

export function PageIntro({
  eyebrow,
  title,
  introduction,
  density = "default",
}: PageIntroProps) {
  const compact = density === "compact"

  return (
    <header
      className={cn(
        "border-b border-border",
        compact ? "py-10 lg:py-12" : "py-16 lg:py-20",
      )}
    >
      <div className="container flex flex-col gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
          {eyebrow}
        </p>
        <h1
          className={cn(
            "max-w-4xl font-display font-semibold tracking-tight",
            compact ? "text-3xl sm:text-4xl" : "text-4xl sm:text-6xl",
          )}
        >
          {title}
        </h1>
        <p
          className={cn(
            "max-w-2xl leading-relaxed text-muted-foreground",
            compact ? "text-base leading-7" : "text-lg leading-8",
          )}
        >
          {introduction}
        </p>
      </div>
    </header>
  )
}
