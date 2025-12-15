'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useStatistics, OdsustvaStats } from '@/hooks/useStatistics';
import { format } from 'date-fns';
import { bs, de } from 'date-fns/locale';
import { useLanguage } from '@/lib/contexts/LanguageContext';

interface NaredniTerminCardProps {
  organizationId: string;
  mualimId?: string; // Ako je proslijeđen, filtrira samo po mualimovim razredima
}

export function NaredniTerminCard({ organizationId, mualimId }: NaredniTerminCardProps) {
  const { t, locale } = useLanguage();
  const dateLocale = locale === 'de' ? de : bs;
  const { getOdsustvaStats, loading } = useStatistics();
  const [stats, setStats] = useState<OdsustvaStats | null>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (organizationId) {
      getOdsustvaStats(organizationId, mualimId).then(setStats).catch(console.error);
    }
  }, [organizationId, mualimId, getOdsustvaStats]);

  if (loading || !stats) {
    return (
      <Card className="mb-6">
        <CardContent className="py-6">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-slate-600">{t("common.loading")}</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  const { nextClassDate, total, poRazredima } = stats;
  const formattedDate = format(new Date(nextClassDate), "EEEE, d. MMMM", { locale: dateLocale });
  const hasOdsustva = total.odsutnih > 0;

  return (
    <Card className="mb-6">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <span>{t("nextClass.title")} - {formattedDate}</span>
          {hasOdsustva && (
            <span className="text-sm font-normal text-orange-600 bg-orange-100 px-2 py-1 rounded">
              {total.odsutnih} {total.odsutnih === 1 ? t("nextClass.absenceSingle") : t("nextClass.absencePlural")}
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Ukupna statistika */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-green-600">{total.dolazi}</span>
            <span className="text-slate-600">/ {total.ukupnoUcenika} {t("nextClass.studentsComing")}</span>
          </div>
        </div>

        {/* Lista odsustva po razredima */}
        {hasOdsustva && (
          <div>
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-sm text-blue-600 hover:text-blue-800 mb-3"
            >
              {expanded ? `▼ ${t("nextClass.hideDetails")}` : `▶ ${t("nextClass.showDetails")}`}
            </button>

            {expanded && (
              <div className="space-y-3 mt-2">
                {poRazredima
                  .filter(r => r.odsutnih > 0)
                  .map(razred => (
                    <div key={razred.razredId} className="bg-slate-50 rounded-lg p-3">
                      <div className="font-medium text-slate-800 mb-2">
                        {razred.razredNaziv}
                        <span className="text-sm font-normal text-slate-500 ml-2">
                          ({razred.dolazi}/{razred.ukupnoUcenika} {t("nextClass.coming")})
                        </span>
                      </div>
                      <ul className="space-y-1">
                        {razred.odsustva.map(odsustvo => (
                          <li key={odsustvo.studentId} className="text-sm text-slate-600 flex items-start">
                            <span className="text-orange-500 mr-2">•</span>
                            <span>
                              {odsustvo.studentName}
                              {odsustvo.razlog && (
                                <span className="text-slate-400 ml-1">- {odsustvo.razlog}</span>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {!hasOdsustva && (
          <p className="text-green-600 text-sm">{t("nextClass.allComing")}</p>
        )}
      </CardContent>
    </Card>
  );
}
