"use client"

import { useEffect, useState } from "react"

import type { TimelineNavItem } from "@/lib/timeline-items"
import { cn } from "@/lib/utils"

type TimelineNavProps = {
  items: TimelineNavItem[]
  ariaLabel: string
  className?: string
}

export function TimelineNav({ items, ariaLabel, className }: TimelineNavProps) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null)

  useEffect(() => {
    if (items.length === 0) return

    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element))

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 1],
      },
    )

    for (const section of sections) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [items])

  if (items.length === 0) return null

  return (
    <>
      <nav
        aria-label={ariaLabel}
        className={cn(
          "border-b border-border pb-6 lg:hidden",
          className,
        )}
      >
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          {ariaLabel}
        </p>
        <ul className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {items.map((item) => (
            <li key={item.id} className="shrink-0">
              <TimelineNavLink item={item} active={activeId === item.id} compact />
            </li>
          ))}
        </ul>
      </nav>

      <nav
        aria-label={ariaLabel}
        className={cn("hidden lg:block", className)}
      >
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          {ariaLabel}
        </p>
        <ul className="relative border-l-2 border-border">
          {items.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden
                className={cn(
                  "absolute top-[1.125rem] -left-[0.4375rem] size-3.5 rounded-full border-2 border-background transition-colors",
                  activeId === item.id
                    ? "bg-accent"
                    : "bg-border group-hover:bg-accent/60",
                )}
              />
              <TimelineNavLink item={item} active={activeId === item.id} className="group" />
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

function TimelineNavLink({
  item,
  active,
  compact = false,
  className,
}: {
  item: TimelineNavItem
  active: boolean
  compact?: boolean
  className?: string
}) {
  return (
    <a
      href={`#${item.id}`}
      aria-current={active ? "location" : undefined}
      className={cn(
        "block min-h-11 transition-colors",
        compact
          ? "max-w-[14rem] rounded-lg border border-border px-3 py-2.5 hover:border-accent/40 hover:bg-muted/30"
          : "border-l-2 border-transparent py-2.5 pl-5 hover:border-accent/30 hover:bg-muted/20",
        active && !compact && "border-accent bg-muted/20",
        active && compact && "border-accent/50 bg-muted/30",
        className,
      )}
    >
      <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
        {item.period}
      </span>
      <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
        {item.organisation}
      </span>
      <span
        className={cn(
          "mt-1 block leading-snug text-foreground/90",
          compact ? "line-clamp-2 text-xs" : "font-display text-sm font-medium",
        )}
      >
        {item.title}
      </span>
    </a>
  )
}
