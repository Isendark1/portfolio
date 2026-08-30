import { ArrowUpRightIcon } from "lucide-react"
import Link from "next/link"

import type { CaseStudy } from "@/content"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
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
  className?: string
}

export function CaseStudyCard({
  caseStudy,
  href,
  actionLabel,
  labels,
  className,
}: CaseStudyCardProps) {
  return (
    <article id={caseStudy.id} className={cn("h-full min-w-0", className)}>
      <Card className="h-full transition-colors hover:ring-accent/40">
        <CardHeader>
          <CardTitle>
            <h3 className="font-display text-2xl font-semibold tracking-tight">
              {caseStudy.title}
            </h3>
          </CardTitle>
          <CardDescription className="break-words leading-6">{caseStudy.context}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {labels.role}
            </p>
            <p className="break-words leading-7">{caseStudy.role}</p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {labels.outcome}
            </p>
            <p className="break-words leading-7">
              {caseStudy.impactSummary ?? caseStudy.proofPoints[0]?.label}
            </p>
          </div>
          {caseStudy.proofPoints.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 border-y border-border py-4 sm:grid-cols-3">
              {caseStudy.proofPoints.map((point) => (
                <div key={`${caseStudy.id}-${point.label}`} className="min-w-0">
                  <p className="font-display text-xl font-semibold text-accent">{point.value}</p>
                  <p className="break-words text-xs leading-4 text-muted-foreground">{point.label}</p>
                </div>
              ))}
            </div>
          ) : null}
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
