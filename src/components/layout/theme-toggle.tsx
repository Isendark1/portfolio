"use client"

import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import type { NavigationContent } from "@/content"
import { Button } from "@/components/ui/button"

type ThemeToggleProps = {
  labels: NavigationContent["themeLabels"]
}

export function ThemeToggle({ labels }: ThemeToggleProps) {
  const { setTheme, theme = "system" } = useTheme()

  if (theme === "light") {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={labels.useDark}
        onClick={() => setTheme("dark")}
      >
        <MoonIcon />
      </Button>
    )
  }

  if (theme === "dark") {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={labels.useSystem}
        onClick={() => setTheme("system")}
      >
        <MonitorIcon />
      </Button>
    )
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={labels.useLight}
      onClick={() => setTheme("light")}
    >
      <SunIcon />
    </Button>
  )
}
