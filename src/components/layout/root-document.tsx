import { DM_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google"
import { ThemeProvider } from "next-themes"

import { getContent, type Locale } from "@/content"
import { Toaster } from "@/components/ui/sonner"

import { PersonJsonLd } from "./person-json-ld"
import { SiteFooter } from "./site-footer"
import { SiteHeader } from "./site-header"

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
})

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
})

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

type RootDocumentProps = {
  locale: Locale
  children: React.ReactNode
}

export function RootDocument({ locale, children }: RootDocumentProps) {
  const content = getContent(locale)

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} font-body`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <a
            href="#main-content"
            className="sr-only rounded-md bg-background px-4 py-3 text-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            {content.navigation.skipToContentLabel}
          </a>
          <PersonJsonLd
            locale={locale}
            profile={content.profile}
            languages={content.languages}
          />
          <SiteHeader locale={locale} navigation={content.navigation} />
          <main id="main-content">{children}</main>
          <SiteFooter locale={locale} content={content} />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
