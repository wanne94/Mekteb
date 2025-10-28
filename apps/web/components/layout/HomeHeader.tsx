"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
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
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/mekteb-logo.jpg"
              alt="Mekteb Logo"
              width={48}
              height={48}
              className="object-contain rounded-md"
              priority
            />
            <span className="hidden sm:inline-block text-xl font-bold text-slate-900">
              Mekteb
            </span>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <a
            href="#o-mektebu"
            className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
          >
            {t("nav.about")}
          </a>
          <a
            href="#predmeti"
            className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
          >
            {t("nav.subjects")}
          </a>
          <a
            href="#stepeni"
            className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
          >
            {t("nav.levels")}
          </a>
          <a
            href="#upis"
            className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
          >
            {t("nav.enroll")}
          </a>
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
