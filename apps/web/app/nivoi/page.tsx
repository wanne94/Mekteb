"use client"

import { LevelsSection } from "@/components/sections/LevelsSection";
import { HomeHeader } from "@/components/layout/HomeHeader";
import { LanguageProvider } from "@/lib/contexts/LanguageContext";
import { messages } from "@/messages";

function LevelsPageContent() {
  return (
    <div className="min-h-screen flex flex-col">
      <HomeHeader />
      <LevelsSection />

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400">
            © {new Date().getFullYear()} Mekteb. Sva prava zadržana.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function LevelsPage() {
  return (
    <LanguageProvider messages={messages}>
      <LevelsPageContent />
    </LanguageProvider>
  );
}
