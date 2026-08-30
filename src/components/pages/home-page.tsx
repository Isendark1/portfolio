import Image from "next/image"
import Link from "next/link"

import { getCareerRoles, type Locale, type PortfolioContent } from "@/content"
import { isEditorialProofImage } from "@/content/media"
import { CapabilityGrid } from "@/components/sections/capability-grid"
import { CaseStudyCard } from "@/components/sections/case-study-card"
import { MetricStrip } from "@/components/sections/metric-strip"
import { buttonVariants } from "@/components/ui/button"
import { EditorialImage } from "@/components/ui/editorial-image"
import { ReportDownloadLink } from "@/components/ui/report-download-link"
import { localizePath } from "@/lib/locale"
import { cn } from "@/lib/utils"

type HomePageProps = {
  locale: Locale
  content: PortfolioContent
}

function SectionHeading({
  title,
  action,
}: {
  title: string
  action?: { href: string; label: string }
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {action ? (
        <Link
          href={action.href}
          className={cn(buttonVariants({ variant: "ghost" }), "self-start sm:self-auto")}
        >
          {action.label}
        </Link>
      ) : null}
    </div>
  )
}

export function HomePage({ locale, content }: HomePageProps) {
  const { profile, pages, metrics, caseStudies, testimonials, capabilities, articles } =
    content
  const featuredStudies = caseStudies.filter((study) => study.featured).slice(0, 3)
  const careerSnapshot = getCareerRoles(content).slice(0, 2)
  const selectedArticles = articles.slice(0, 2)
  const hireHref = localizePath("/contact", locale)
  const freelanceHref = `${localizePath("/contact", locale)}?intent=freelance`

  return (
    <div className="flex flex-col">
      <section className="hero-enter border-b border-border">
        <div className="container grid gap-12 py-16 lg:grid-cols-12 lg:items-start lg:gap-8 lg:py-24">
          <div className="flex flex-col gap-8 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              {profile.role}
            </p>
            <div className="flex flex-col gap-5">
              <h1 className="max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">
                {profile.hero}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                {profile.introduction}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href={hireHref}
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                {profile.permanentCta}
              </Link>
              <Link
                href={freelanceHref}
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                {profile.freelanceCta}
              </Link>
            </div>
            <MetricStrip metrics={metrics} />
            <div
              data-testid="hero-portrait"
              className="relative aspect-square w-full max-w-xs overflow-hidden rounded-xl border border-border lg:hidden"
            >
              <Image
                src={profile.portrait}
                alt={profile.portraitAlt}
                fill
                sizes="20rem"
                className="object-cover object-[50%_20%]"
                priority
              />
            </div>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5 lg:items-end">
            <div
              data-testid="hero-portrait"
              className="relative hidden aspect-square w-full max-w-sm overflow-hidden rounded-xl border border-border lg:block"
            >
              <Image
                src={profile.portrait}
                alt={profile.portraitAlt}
                fill
                sizes="24rem"
                className="object-cover object-[50%_20%]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-enter border-b border-border py-16 lg:py-20">
        <div className="container flex flex-col gap-10">
          <SectionHeading
            title={pages.home.impactTitle}
            action={{
              href: localizePath("/work", locale),
              label: pages.home.impactLinkLabel,
            }}
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {featuredStudies.map((caseStudy, index) => (
              <CaseStudyCard
                key={caseStudy.id}
                caseStudy={caseStudy}
                href={`${localizePath("/work", locale)}#${caseStudy.id}`}
                actionLabel={pages.home.impactLinkLabel}
                labels={{
                  role: pages.home.roleLabel,
                  outcome: pages.home.outcomeLabel,
                }}
                className={index === 0 ? "lg:col-span-2" : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-enter border-b border-border py-16 lg:py-20">
        <div className="container flex flex-col gap-10">
          <SectionHeading title={pages.home.testimonialsTitle} />
          <div className="grid gap-8 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.id}
                className="flex flex-col gap-6 border-l border-accent pl-6"
              >
                <blockquote className="text-lg leading-8">{testimonial.quote}</blockquote>
                <figcaption className="flex flex-col gap-1">
                  <span className="font-display font-semibold">{testimonial.author}</span>
                  <span className="text-sm text-muted-foreground">{testimonial.position}</span>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {testimonial.source}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section-enter border-b border-border py-16 lg:py-20">
        <div className="container flex flex-col gap-10">
          <SectionHeading
            title={pages.home.careerTitle}
            action={{
              href: localizePath("/experience", locale),
              label: pages.home.careerLinkLabel,
            }}
          />
          <ol className="grid gap-8 lg:grid-cols-2">
            {careerSnapshot.map((role, index) => (
              <li key={role.id} className="flex flex-col gap-4 border-t border-border pt-6">
                {role.organisationImage &&
                isEditorialProofImage(role.organisationImage) &&
                (index === 0 || careerSnapshot[index - 1]?.organisation !== role.organisation) ? (
                  <EditorialImage
                    image={role.organisationImage}
                    layout="compact"
                    className="max-w-md"
                  />
                ) : null}
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  {role.organisation} · {role.period}
                </p>
                <h3 className="font-display text-2xl font-semibold tracking-tight">
                  {role.title}
                </h3>
                <p className="text-muted-foreground">
                  {role.organisation}
                  {role.organisationDetail ? ` · ${role.organisationDetail}` : ""}
                </p>
                <p className="leading-7">{role.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-enter border-b border-border py-16 lg:py-20">
        <div className="container flex flex-col gap-10">
          <SectionHeading title={pages.home.capabilitiesTitle} />
          <CapabilityGrid capabilities={capabilities} />
        </div>
      </section>

      <section className="section-enter border-b border-border py-16 lg:py-20">
        <div className="container flex flex-col gap-10">
          <SectionHeading
            title={pages.home.writingTitle}
            action={{
              href: localizePath("/writing", locale),
              label: pages.home.writingLinkLabel,
            }}
          />
          <ul className="flex flex-col gap-6">
            {selectedArticles.map((article) => (
              <li key={article.id} className="flex flex-col gap-3 border-t border-border pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {article.date} · {article.readTime}
                </p>
                <h3 className="font-display text-2xl font-semibold tracking-tight">
                  {article.title}
                </h3>
                <p className="max-w-3xl leading-7 text-muted-foreground">{article.excerpt}</p>
                {article.format === "pdf" ? (
                  <ReportDownloadLink
                    report={{
                      href: article.url,
                      label: content.pages.writing.downloadLabel,
                    }}
                    className={cn(buttonVariants({ variant: "ghost" }), "self-start px-0")}
                  />
                ) : (
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(buttonVariants({ variant: "ghost" }), "self-start")}
                  >
                    {content.pages.writing.readLabel}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-enter py-20 lg:py-24">
        <div className="container grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              {pages.home.finalTitle}
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
              {pages.home.finalIntroduction}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Link
              href={hireHref}
              className={buttonVariants({ variant: "default", size: "lg" })}
            >
              {profile.permanentCta}
            </Link>
            <Link
              href={freelanceHref}
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              {profile.freelanceCta}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
