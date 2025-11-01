"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Razred,
  Student,
  subjects,
  getStudentsWhoCompletedInOblast
} from "@mekteb/shared";
import { BookOpen, Plus } from "lucide-react";

interface ClassSubjectsTabProps {
  razred: Razred;
  students: Array<Student | undefined>;
  razredId: number;
  orgSlug: string;
}

export function ClassSubjectsTab({
  razred,
  students,
  razredId,
  orgSlug,
}: ClassSubjectsTabProps) {
  const validStudents = students.filter((s): s is Student => s !== undefined);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">Oblasti i predmeti</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Kliknite na oblast da vidite predmete i označite položene učenike
          </p>
        </div>
        <Button asChild>
          <Link href={`/org/${orgSlug}/mualim/razred/${razredId}/dodaj-oblast`}>
            <Plus className="w-4 h-4 mr-2" />
            Dodaj oblast
          </Link>
        </Button>
      </div>

      {/* Oblasti grid */}
      {razred.oblastiPredmeti.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <div className="text-center">
              <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Nema oblasti u ovom razredu</h3>
              <p className="text-muted-foreground mb-4">
                Dodajte oblasti kako biste organizovali predmete po tematskim cjelinama
              </p>
              <Button asChild>
                <Link href={`/org/${orgSlug}/mualim/razred/${razredId}/dodaj-oblast`}>
                  <Plus className="w-4 h-4 mr-2" />
                  Dodaj prvu oblast
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Grupiraj oblasti po nazivu */}
          {Array.from(new Set(razred.oblastiPredmeti.map((op) => op.oblastNaziv))).map(
            (oblastNaziv) => {
              const oblastiSaIstimNazivom = razred.oblastiPredmeti.filter(
                (op) => op.oblastNaziv === oblastNaziv
              );

              // Izračunaj ukupan broj položenih za ovu oblast
              let ukupnoPolozenih = 0;
              oblastiSaIstimNazivom.forEach((oblast) => {
                const polozeni = getStudentsWhoCompletedInOblast(
                  razredId,
                  oblastNaziv,
                  oblast.subjectId
                );
                ukupnoPolozenih += polozeni.length;
              });

              // Ukupan broj mogućih položenih (broj predmeta * broj učenika)
              const ukupnoMogucih = oblastiSaIstimNazivom.length * validStudents.length;
              const progressPercentage =
                ukupnoMogucih > 0 ? Math.round((ukupnoPolozenih / ukupnoMogucih) * 100) : 0;

              return (
                <Card
                  key={oblastNaziv}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="text-lg">{oblastNaziv}</CardTitle>
                    <CardDescription>
                      {oblastiSaIstimNazivom[0]?.opis || "Nema opisa"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Predmeti */}
                    <div>
                      <p className="text-xs text-muted-foreground mb-2 font-medium">
                        Predmeti:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {oblastiSaIstimNazivom.map((oblast) => {
                          const subject = subjects.find((s) => s.id === oblast.subjectId);
                          if (!subject) return null;
                          return (
                            <Badge
                              key={`${oblastNaziv}-${oblast.subjectId}`}
                              variant="secondary"
                              className="text-xs"
                            >
                              {subject.icon} {subject.name}
                            </Badge>
                          );
                        })}
                      </div>
                    </div>

                    {/* Progress */}
                    <div>
                      <div className="flex justify-between text-xs text-muted-foreground mb-2">
                        <span>Ukupno položeno</span>
                        <span className="font-semibold">
                          {ukupnoPolozenih}/{ukupnoMogucih} ({progressPercentage}%)
                        </span>
                      </div>
                      <Progress value={progressPercentage} className="h-2" />
                    </div>

                    {/* Dugme */}
                    <Button asChild variant="outline" className="w-full">
                      <Link
                        href={`/org/${orgSlug}/mualim/razred/${razredId}/oblast/${encodeURIComponent(oblastNaziv)}`}
                      >
                        Otvori oblast →
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            }
          )}
        </div>
      )}
    </div>
  );
}
