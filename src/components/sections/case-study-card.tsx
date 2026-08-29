import { ArrowUpRightIcon } from "lucide-react"
import Link from "next/link"

import type { CaseStudy } from "@/content"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type CaseStudyCardProps = {
  caseStudy: CaseStudy
  href: string
  actionLabel: string
  labels: {
    role: string
    outcome: string
  }
}

export function CaseStudyCard({
  caseStudy,
  href,
  actionLabel,
  labels,
}: CaseStudyCardProps) {
  return (
    <article id={caseStudy.id} className="h-full">
      <Card className="h-full transition-colors hover:ring-accent/40">
        <CardHeader>
          <CardTitle>
            <h3 className="font-display text-2xl font-semibold tracking-tight">
              {caseStudy.title}
            </h3>
          </CardTitle>
          <CardDescription className="leading-6">{caseStudy.context}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {labels.role}
            </p>
            <p className="leading-6">{caseStudy.role}</p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {labels.outcome}
            </p>
            <p className="leading-6">{caseStudy.outcomes[0]}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {caseStudy.technologies.slice(0, 5).map((technology) => (
              <Badge key={technology} variant="outline">
                {technology}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <Link
            href={href}
            aria-label={`${actionLabel}: ${caseStudy.title}`}
            className={buttonVariants({ variant: "ghost" })}
          >
            {actionLabel}
            <ArrowUpRightIcon data-icon="inline-end" />
          </Link>
        </CardFooter>
      </Card>
    </article>
  )
}
