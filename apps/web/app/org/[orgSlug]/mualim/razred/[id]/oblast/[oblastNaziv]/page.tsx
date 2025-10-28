"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  getClassById,
  getOblastDetails,
  subjects,
  getStudentsWhoCompletedInOblast,
} from '@mekteb/shared';

interface PageProps {
  params: Promise<{
    orgSlug: string;
    id: string;
    oblastNaziv: string;
  }>;
}

export default function OblastDetailsPage({ params }: PageProps) {
  const [orgSlug, setOrgSlug] = useState<string>("");
  const [razredId, setRazredId] = useState<number | null>(null);
  const [oblastNaziv, setOblastNaziv] = useState<string>("");
  const [razred, setRazred] = useState<ReturnType<typeof getClassById>>(undefined);
  const [oblastiPredmeti, setOblastiPredmeti] = useState<
    ReturnType<typeof getOblastDetails>
  >([]);

  // Učitaj podatke
  useEffect(() => {
    params.then(({ orgSlug: slug, id, oblastNaziv: naziv }) => {
      const parsedId = parseInt(id);
      const decodedNaziv = decodeURIComponent(naziv);

      setOrgSlug(slug);
      setRazredId(parsedId);
      setOblastNaziv(decodedNaziv);

      const loadedRazred = getClassById(parsedId);
      setRazred(loadedRazred);

      if (loadedRazred) {
        const oblasti = getOblastDetails(parsedId, decodedNaziv);
        setOblastiPredmeti(oblasti);
      }
    });
  }, [params]);

  if (razredId === null || !razred || oblastiPredmeti.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-slate-600">Oblast nije pronađena</p>
              <div className="mt-4 text-center">
                <Button asChild>
                  <Link href={"/org/" + orgSlug + "/mualim"}>← Nazad na Mualim Panel</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const ukupnoUcenika = razred.studentIds.length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-slate-600">
          <Link href={"/org/" + orgSlug + "/mualim"} className="hover:text-slate-900">
            Dashboard
          </Link>
          {" > "}
          <Link
            href={"/org/" + orgSlug + "/mualim/razred/" + razredId}
            className="hover:text-slate-900"
          >
            {razred.naziv}
          </Link>
          {" > "}
          <span className="text-slate-900 font-medium">{oblastNaziv}</span>
        </div>

        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Oblast: {oblastNaziv}
            </h1>
            <p className="text-slate-600">
              {razred.naziv} (Stepen {razred.stepen})
            </p>
            {oblastiPredmeti[0]?.opis && (
              <p className="text-slate-500 mt-2 italic">{oblastiPredmeti[0].opis}</p>
            )}
          </div>
          <Button asChild variant="outline">
            <Link href={"/org/" + orgSlug + "/mualim/razred/" + razredId}>← Nazad na razred</Link>
          </Button>
        </div>

        {/* Informacije o oblasti */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Predmeti</CardTitle>
              <CardDescription>U ovoj oblasti</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-slate-900">
                {oblastiPredmeti.length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Učenika u razredu</CardTitle>
              <CardDescription>Ukupno</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-blue-600">{ukupnoUcenika}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Ukupno položeno</CardTitle>
              <CardDescription>Svi predmeti u oblasti</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-green-600">
                {oblastiPredmeti.reduce((sum, op) => {
                  return (
                    sum +
                    getStudentsWhoCompletedInOblast(razredId, oblastNaziv, op.subjectId)
                      .length
                  );
                }, 0)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Lista predmeta */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Predmeti u ovoj oblasti
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {oblastiPredmeti.map((oblast) => {
              const subject = subjects.find((s) => s.id === oblast.subjectId);
              if (!subject) return null;

              const polozeniUcenci = getStudentsWhoCompletedInOblast(
                razredId,
                oblastNaziv,
                oblast.subjectId
              );
              const brojPolozenih = polozeniUcenci.length;
              const procenatPolozenih =
                ukupnoUcenika > 0 ? Math.round((brojPolozenih / ukupnoUcenika) * 100) : 0;

              // Izračunaj prosječnu ocjenu
              let prosjecnaOcjena = "N/A";
              if (polozeniUcenci.length > 0) {
                const ocjene = {
                  odlican: 5,
                  "vrlo-dobar": 4,
                  dobar: 3,
                  dovoljan: 2,
                };
                const sumOcjena = polozeniUcenci.reduce(
                  (sum, sc) => sum + (ocjene[sc.grade] || 0),
                  0
                );
                const avgOcjena = sumOcjena / polozeniUcenci.length;

                if (avgOcjena >= 4.5) prosjecnaOcjena = "Odličan";
                else if (avgOcjena >= 3.5) prosjecnaOcjena = "Vrlo dobar";
                else if (avgOcjena >= 2.5) prosjecnaOcjena = "Dobar";
                else prosjecnaOcjena = "Dovoljan";
              }

              return (
                <Card
                  key={oblast.oblastNaziv + "-" + oblast.subjectId}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{subject.icon}</span>
                      <div>
                        <CardTitle className="text-xl">{subject.name}</CardTitle>
                        <CardDescription>{subject.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Statistika */}
                    <div className="grid grid-cols-2 gap-4 pb-4 border-b">
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Položilo učenika</p>
                        <p className="text-2xl font-bold text-green-600">
                          {brojPolozenih}/{ukupnoUcenika}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Prosječna ocjena</p>
                        <p className="text-lg font-semibold text-slate-900">
                          {prosjecnaOcjena}
                        </p>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div>
                      <div className="flex justify-between text-xs text-slate-600 mb-2">
                        <span>Procenat položenih</span>
                        <span className="font-semibold">{procenatPolozenih}%</span>
                      </div>
                      <Progress value={procenatPolozenih} className="h-2" />
                    </div>

                    {/* Dugme za označavanje */}
                    <Button asChild className="w-full">
                      <Link
                        href={"/org/" + orgSlug + "/mualim/razred/" + razredId + "/oblast/" + encodeURIComponent(oblastNaziv) + "/predmet/" + subject.id}
                      >
                        Označi položene učenike →
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Info box */}
        <Card className="mt-8 border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <span className="text-2xl">ℹ️</span>
              <div>
                <p className="text-sm text-slate-700 font-medium mb-1">
                  Kako označiti položene učenike?
                </p>
                <p className="text-xs text-slate-600">
                  Kliknite na dugme &ldquo;Označi položene učenike&rdquo; pored predmeta da otvorite
                  stranicu za označavanje. Tamo možete označiti koje učenike su položili
                  predmet u okviru ove oblasti &ldquo;{oblastNaziv}&rdquo;.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
