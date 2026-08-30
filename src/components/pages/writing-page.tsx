import type { Locale, PortfolioContent } from "@/content"
import { buttonVariants } from "@/components/ui/button"
import { ReportDownloadLink } from "@/components/ui/report-download-link"
import { cn } from "@/lib/utils"

import { PageIntro } from "./page-intro"

type WritingPageProps = {
  locale: Locale
  content: PortfolioContent
}

export function WritingPage({ content }: WritingPageProps) {
  const copy = content.pages.writing

  return (
    <div className="flex flex-col">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        introduction={copy.introduction}
      />
      <ul className="container flex flex-col py-16 lg:py-20">
        {content.articles.map((article) => (
          <li key={article.id} className="grid gap-4 border-t border-border py-10 lg:grid-cols-12">
            <p className="font-mono text-sm text-muted-foreground lg:col-span-3">
              {article.date} · {article.readTime}
            </p>
            <div className="flex flex-col gap-4 lg:col-span-9">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                {article.category}
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight">
                {article.title}
              </h2>
              <p className="max-w-3xl leading-7 text-muted-foreground">{article.excerpt}</p>
              {article.format === "pdf" ? (
                <ReportDownloadLink
                  report={{ href: article.url, label: copy.downloadLabel }}
                  className={cn(buttonVariants({ variant: "ghost" }), "self-start px-0")}
                />
              ) : (
                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(buttonVariants({ variant: "ghost" }), "self-start")}
                >
                  {copy.readLabel}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
