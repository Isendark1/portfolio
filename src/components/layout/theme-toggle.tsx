"use client"

import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import type { NavigationContent } from "@/content"
import { Button } from "@/components/ui/button"

type ThemeToggleProps = {
  labels: NavigationContent["themeLabels"]
}

export function ThemeToggle({ labels }: ThemeToggleProps) {
  const { setTheme, theme = "dark" } = useTheme()
  const isLight = theme === "light"
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={isLight ? labels.useDark : labels.useLight}
      onClick={() => setTheme(isLight ? "dark" : "light")}
    >
      {isLight ? <MoonIcon /> : <SunIcon />}
    </Button>
  )
}
