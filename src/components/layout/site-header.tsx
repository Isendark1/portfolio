"use client"

import { MenuIcon, XIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

import type { Locale, NavigationContent } from "@/content"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { localizePath } from "@/lib/locale"
import { cn } from "@/lib/utils"

import { ThemeToggle } from "./theme-toggle"

type SiteHeaderProps = {
  locale: Locale
  navigation: NavigationContent
}

export function SiteHeader({ locale, navigation }: SiteHeaderProps) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const englishPath = localizePath(pathname, "en")
  const frenchPath = localizePath(pathname, "fr")

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="container flex min-h-16 items-center justify-between gap-6">
        <Link
          href={localizePath("/", locale)}
          className="flex min-h-11 items-center gap-3 font-display font-semibold tracking-tight"
        >
          <span aria-hidden="true" className="font-mono text-sm text-accent">
            NM/
          </span>
          <span>Nasrallah Mohammi</span>
        </Link>

        <nav
          aria-label={navigation.primaryLabel}
          className="hidden items-center gap-1 lg:flex"
        >
          {navigation.items.map((item) => {
            const href = localizePath(item.href, locale)
            const active = pathname === href

            return (
              <Link
                key={item.href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  active && "bg-muted text-foreground",
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-1 lg:flex">
          <div className="flex items-center rounded-md border border-border p-1 font-mono text-xs">
            <Link
              href={englishPath}
              aria-current={locale === "en" ? "page" : undefined}
              className={cn(
                "flex min-h-9 min-w-9 items-center justify-center rounded-sm px-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                locale === "en" && "bg-muted text-foreground",
              )}
            >
              EN
            </Link>
            <Link
              href={frenchPath}
              aria-current={locale === "fr" ? "page" : undefined}
              className={cn(
                "flex min-h-9 min-w-9 items-center justify-center rounded-sm px-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                locale === "fr" && "bg-muted text-foreground",
              )}
            >
              FR
            </Link>
          </div>
          <ThemeToggle labels={navigation.themeLabels} />
          <Link
            href={localizePath("/contact", locale)}
            className={buttonVariants({ variant: "default" })}
          >
            {navigation.items.find(({ href }) => href === "/contact")?.label}
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle labels={navigation.themeLabels} />
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger
              render={<Button type="button" variant="ghost" size="icon" />}
            >
              <MenuIcon />
              <span className="sr-only">{navigation.openMenuLabel}</span>
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              className="w-full"
              aria-label={navigation.primaryLabel}
            >
              <SheetHeader className="flex-row items-center justify-between border-b border-border">
                <SheetTitle>{navigation.primaryLabel}</SheetTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={navigation.closeMenuLabel}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <XIcon />
                </Button>
              </SheetHeader>
              <nav
                aria-label={navigation.primaryLabel}
                className="flex flex-1 flex-col gap-2 p-4"
              >
                {navigation.items.map((item) => {
                  const href = localizePath(item.href, locale)
                  const active = pathname === href

                  return (
                    <Link
                      key={item.href}
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center rounded-md px-4 text-base text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        active && "bg-muted text-foreground",
                      )}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )
                })}
                <div className="mt-auto flex items-center gap-2 border-t border-border pt-4 font-mono text-sm">
                  <Link
                    href={englishPath}
                    aria-current={locale === "en" ? "page" : undefined}
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "flex-1",
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    EN
                  </Link>
                  <Link
                    href={frenchPath}
                    aria-current={locale === "fr" ? "page" : undefined}
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "flex-1",
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    FR
                  </Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
