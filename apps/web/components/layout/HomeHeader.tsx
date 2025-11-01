"use client"

import * as React from "react"
import Link from "next/link"
import { BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher"
import { useLanguage } from "@/lib/contexts/LanguageContext"

export function HomeHeader() {
  const { locale, setLocale, t } = useLanguage()

  return (
    <header className="fixed top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-lg shadow-md">
              <BookOpen className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
            <span className="hidden sm:inline-block text-xl font-bold text-slate-900">
              Mekteb
            </span>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/o-nama"
            className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
          >
            {t("nav.about")}
          </Link>
          <Link
            href="/predmeti"
            className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
          >
            {t("nav.subjects")}
          </Link>
          <Link
            href="/nivoi"
            className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
          >
            {t("nav.levels")}
          </Link>
          <Link
            href="/#upis"
            className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
          >
            {t("nav.enroll")}
          </Link>
        </nav>

        {/* Right side - Language Switcher & Login */}
        <div className="flex items-center gap-3">
          <LanguageSwitcher currentLocale={locale} onLocaleChange={setLocale} />
          <Button asChild variant="outline" size="sm">
            <Link href="/login">{t("nav.login")}</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
