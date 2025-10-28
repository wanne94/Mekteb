"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/lib/contexts/LanguageContext";

export function WhyEnrollSection() {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: "✅",
      iconBg: "bg-green-100",
      title: t("whyEnroll.benefits.1.title"),
      description: t("whyEnroll.benefits.1.description")
    },
    {
      icon: "👨‍🏫",
      iconBg: "bg-blue-100",
      title: t("whyEnroll.benefits.2.title"),
      description: t("whyEnroll.benefits.2.description")
    },
    {
      icon: "📊",
      iconBg: "bg-purple-100",
      title: t("whyEnroll.benefits.3.title"),
      description: t("whyEnroll.benefits.3.description")
    },
    {
      icon: "📚",
      iconBg: "bg-yellow-100",
      title: t("whyEnroll.benefits.4.title"),
      description: t("whyEnroll.benefits.4.description")
    },
    {
      icon: "👪",
      iconBg: "bg-pink-100",
      title: t("whyEnroll.benefits.5.title"),
      description: t("whyEnroll.benefits.5.description")
    },
    {
      icon: "🌟",
      iconBg: "bg-orange-100",
      title: t("whyEnroll.benefits.6.title"),
      description: t("whyEnroll.benefits.6.description")
    }
  ];

  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Naslov */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {t("whyEnroll.title")}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {t("whyEnroll.subtitle")}
          </p>
        </div>

        {/* Grid sa benefitima */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-blue-200 group"
            >
              <CardHeader>
                <div className={`w-16 h-16 ${benefit.iconBg} rounded-full flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {benefit.icon}
                </div>
                <CardTitle className="text-xl text-slate-900">
                  {benefit.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-slate-600 leading-relaxed">
                  {benefit.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA sekcija */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl p-8 max-w-3xl mx-auto shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              {t("whyEnroll.cta.title")}
            </h3>
            <p className="text-lg text-blue-50 mb-6">
              {t("whyEnroll.cta.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center gap-2 text-blue-50">
                <span className="text-2xl">⭐</span>
                <span>{t("whyEnroll.cta.feature1")}</span>
              </div>
              <div className="flex items-center gap-2 text-blue-50">
                <span className="text-2xl">🎓</span>
                <span>{t("whyEnroll.cta.feature2")}</span>
              </div>
              <div className="flex items-center gap-2 text-blue-50">
                <span className="text-2xl">💬</span>
                <span>{t("whyEnroll.cta.feature3")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
