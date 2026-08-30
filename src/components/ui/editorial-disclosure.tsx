"use client"

import type { ReactNode } from "react"
import { ChevronDownIcon } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

type EditorialDisclosureProps = {
  value: string
  openLabel: string
  closeLabel: string
  children: ReactNode
  className?: string
  contentClassName?: string
  /** meta = compact uppercase (experience); action = sentence-case link (work) */
  tone?: "meta" | "action"
  onOpenChange?: (open: boolean) => void
}

export function EditorialDisclosure({
  value,
  openLabel,
  closeLabel,
  children,
  className,
  contentClassName,
  tone = "meta",
  onOpenChange,
}: EditorialDisclosureProps) {
  const isAction = tone === "action"

  return (
    <Accordion
      className={cn(isAction ? "mt-2" : "mt-3", className)}
      onValueChange={(next) => onOpenChange?.(next.includes(value))}
    >
      <AccordionItem value={value} className="border-0">
        <AccordionTrigger
          className={cn(
            "h-auto min-h-0 w-fit max-w-full items-center gap-1",
            "rounded-none border-0 px-0 py-0.5",
            "hover:bg-transparent hover:no-underline",
            "focus-visible:rounded-sm",
            "[&_[data-slot=accordion-trigger-icon]]:hidden",
            isAction
              ? "text-sm font-normal normal-case tracking-normal text-muted-foreground hover:text-accent"
              : "font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground hover:text-accent",
          )}
        >
          <span className="group-aria-expanded/accordion-trigger:hidden">{openLabel}</span>
          <span className="hidden group-aria-expanded/accordion-trigger:inline">{closeLabel}</span>
          <ChevronDownIcon
            aria-hidden
            className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-aria-expanded/accordion-trigger:rotate-180 group-hover/accordion-trigger:text-accent"
          />
        </AccordionTrigger>
        <AccordionContent className={contentClassName}>
          <div className={cn(isAction ? "pt-4" : "pt-3")}>{children}</div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
