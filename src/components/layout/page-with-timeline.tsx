import type { ReactNode } from "react"

import { TimelineNav } from "@/components/navigation/timeline-nav"
import type { TimelineNavItem } from "@/lib/timeline-items"
import { cn } from "@/lib/utils"

type PageWithTimelineProps = {
  items: TimelineNavItem[]
  timelineLabel: string
  children: ReactNode
  className?: string
  sidebarClassName?: string
  contentClassName?: string
}

export function PageWithTimeline({
  items,
  timelineLabel,
  children,
  className,
  sidebarClassName,
  contentClassName,
}: PageWithTimelineProps) {
  return (
    <div className={cn("container pb-16 lg:pb-20", className)}>
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
        <div className={cn("lg:sticky lg:top-24 lg:col-span-4 xl:col-span-3", sidebarClassName)}>
          <TimelineNav items={items} ariaLabel={timelineLabel} />
        </div>
        <div className={cn("min-w-0 lg:col-span-8 xl:col-span-9", contentClassName)}>
          {children}
        </div>
      </div>
    </div>
  )
}
