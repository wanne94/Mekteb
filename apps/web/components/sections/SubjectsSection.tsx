"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/lib/contexts/LanguageContext";

export function SubjectsSection() {
  const { t } = useLanguage();

  const subjects = [
    {
      icon: "☪️",
      name: t("subjects.list.teuhid.name"),
      title: t("subjects.list.teuhid.title"),
      description: t("subjects.list.teuhid.description")
    },
    {
      icon: "💧",
      name: t("subjects.list.abdest.name"),
      title: t("subjects.list.abdest.title"),
      description: t("subjects.list.abdest.description")
    },
    {
      icon: "🕌",
      name: t("subjects.list.namaz.name"),
      title: t("subjects.list.namaz.title"),
      description: t("subjects.list.namaz.description")
    },
    {
      icon: "📖",
      name: t("subjects.list.kuran.name"),
      title: t("subjects.list.kuran.title"),
      description: t("subjects.list.kuran.description")
    },
    {
      icon: "🔤",
      name: t("subjects.list.sufara.name"),
      title: t("subjects.list.sufara.title"),
      description: t("subjects.list.sufara.description")
    },
    {
      icon: "📿",
      name: t("subjects.list.hatma.name"),
      title: t("subjects.list.hatma.title"),
      description: t("subjects.list.hatma.description")
    },
    {
      icon: "🎵",
      name: t("subjects.list.tedzvid.name"),
      title: t("subjects.list.tedzvid.title"),
      description: t("subjects.list.tedzvid.description")
    }
  ];

  return (
    <section id="predmeti" className="bg-white py-20 px-4 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        {/* Naslov */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {t("subjects.title")}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {t("subjects.subtitle")}
          </p>
        </div>

        {/* Grid sa predmetima */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-blue-200"
            >
              <CardHeader className="text-center">
                <div className="text-6xl mb-4">{subject.icon}</div>
                <CardTitle className="text-2xl mb-2">{subject.name}</CardTitle>
                <CardDescription className="text-base font-semibold text-blue-600">
                  {subject.title}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 text-center leading-relaxed">
                  {subject.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Dodatna napomena */}
        <div className="mt-12 text-center">
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 max-w-3xl mx-auto">
            <p className="text-slate-700 text-lg">
              <span className="font-semibold text-blue-700">{t("subjects.note")}</span> {t("subjects.noteText")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
