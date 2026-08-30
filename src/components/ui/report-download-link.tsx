import { FileDownIcon } from "lucide-react"

import type { ContentReport } from "@/content"
import { cn } from "@/lib/utils"

type ReportDownloadLinkProps = {
  report: ContentReport
  className?: string
}

export function ReportDownloadLink({ report, className }: ReportDownloadLinkProps) {
  return (
    <a
      href={report.href}
      download
      className={cn(
        "inline-flex w-fit items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-accent",
        className,
      )}
    >
      <FileDownIcon className="size-3.5 shrink-0" aria-hidden />
      {report.label}
    </a>
  )
}
