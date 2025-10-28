"use client"

import * as React from "react"
import type { Locale } from "@/components/shared/LanguageSwitcher"

interface LanguageContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string | string[]
}

const LanguageContext = React.createContext<LanguageContextType | null>(null)

export function useLanguage() {
  const context = React.useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}

interface LanguageProviderProps {
  children: React.ReactNode
  messages: Record<Locale, Record<string, unknown>>
}

export function LanguageProvider({
  children,
  messages,
}: LanguageProviderProps) {
  const [locale, setLocaleState] = React.useState<Locale>("bs")
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    // Load locale from localStorage
    if (typeof window !== "undefined") {
      const savedLocale = localStorage.getItem("mekteb_locale") as Locale
      if (savedLocale && (savedLocale === "bs" || savedLocale === "de")) {
        setLocaleState(savedLocale)
      }
    }
    setMounted(true)
  }, [])

  const setLocale = React.useCallback((newLocale: Locale) => {
    setLocaleState(newLocale)
    if (typeof window !== "undefined") {
      localStorage.setItem("mekteb_locale", newLocale)
    }
  }, [])

  // Simple translation function with nested key support
  const t = React.useCallback(
    (key: string): string | string[] => {
      if (!mounted) return key

      const keys = key.split(".")
      let value: unknown = messages[locale]

      for (const k of keys) {
        if (value && typeof value === "object" && k in value) {
          value = (value as Record<string, unknown>)[k]
        } else {
          // Fallback to key if translation not found
          return key
        }
      }

      // Handle both strings and arrays
      if (typeof value === "string") {
        return value
      } else if (Array.isArray(value)) {
        return value as string[]
      }

      // Fallback to key if neither string nor array
      return key
    },
    [locale, messages, mounted]
  )

  // Don't render children until mounted to avoid hydration mismatch
  if (!mounted) {
    return null
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
