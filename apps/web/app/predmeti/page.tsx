"use client"

import { SubjectsSection } from "@/components/sections/SubjectsSection";
import { HomeHeader } from "@/components/layout/HomeHeader";
import { LanguageProvider } from "@/lib/contexts/LanguageContext";
import { messages } from "@/messages";

function SubjectsPageContent() {
  return (
    <div className="min-h-screen flex flex-col">
      <HomeHeader />
      <SubjectsSection />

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

export default function SubjectsPage() {
  return (
    <LanguageProvider messages={messages}>
      <SubjectsPageContent />
    </LanguageProvider>
  );
}
