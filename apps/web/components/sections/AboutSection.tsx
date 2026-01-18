"use client"

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/contexts/LanguageContext";

interface StatsData {
  studentsCount?: number;
  mualimCount?: number;
  razrediCount?: number;
  stepeniCount?: number;
}

interface AboutSectionProps {
  statsData?: StatsData;
}

export function AboutSection({ statsData: propStatsData }: AboutSectionProps) {
  const { t } = useLanguage();
  const [fetchedStats, setFetchedStats] = useState<StatsData | null>(null);

  // Fetch stats from API if not provided via props
  useEffect(() => {
    if (propStatsData) return;

    const fetchStats = async () => {
      try {
        const response = await fetch("/api/public/stats");
        if (response.ok) {
          const data = await response.json();
          setFetchedStats(data);
        }
      } catch (error) {
        console.error("Failed to fetch public stats:", error);
      }
    };

    fetchStats();
  }, [propStatsData]);

  const statsData = propStatsData || fetchedStats;

  // Koristi proslijeđene statistike, fetched statistike ili default vrijednosti
  const stats = [
    {
      icon: "👨‍🎓",
      number: statsData?.studentsCount ?? 150,
      label: t("about.stats.students"),
      description: t("about.stats.studentsDesc")
    },
    {
      icon: "👨‍🏫",
      number: statsData?.mualimCount ?? 12,
      label: t("about.stats.teachers"),
      description: t("about.stats.teachersDesc")
    },
    {
      icon: "📚",
      number: statsData?.razrediCount ?? 8,
      label: t("about.stats.classes"),
      description: t("about.stats.classesDesc")
    },
    {
      icon: "🎯",
      number: statsData?.stepeniCount ?? 5,
      label: t("about.stats.levels"),
      description: t("about.stats.levelsDesc")
    }
  ];

  return (
    <section id="o-mektebu" className="bg-gradient-to-b from-white to-blue-50 py-20 px-4 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        {/* Naslov sekcije */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            {t("about.title")}
          </h2>
          <div className="max-w-3xl mx-auto space-y-4 text-lg text-slate-600">
            <p>{t("about.description1")}</p>
            <p>{t("about.description2")}</p>
            <p>{t("about.description3")}</p>
          </div>
        </div>

        {/* Statistike */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-blue-100"
            >
              <CardContent className="pt-6 text-center">
                <div className="text-5xl mb-3">{stat.icon}</div>
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-xl font-semibold text-slate-900 mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-slate-600">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Dodatna poruka */}
        <div className="mt-12 text-center">
          <p className="text-lg text-slate-700 max-w-2xl mx-auto">
            {t("about.closingText")}
          </p>
        </div>
      </div>
    </section>
  );
}
