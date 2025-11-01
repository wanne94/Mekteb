"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Student, calculateProgressPercentage } from "@mekteb/shared";
import { User } from "lucide-react";

interface StudentCardProps {
  student: Student;
  orgSlug: string;
}

export function StudentCard({ student, orgSlug }: StudentCardProps) {
  // Koristi postojeću funkciju za izračun napretka
  const overallProgress = calculateProgressPercentage(student.stepen, student.progress);

  return (
    <Link href={`/org/${orgSlug}/mualim/ucenik/${student.id}`}>
      <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center space-y-4">
            {/* Profilna slika */}
            <div className="relative w-20 h-20 rounded-full overflow-hidden bg-gray-100">
              {student.profileImage ? (
                <Image
                  src={student.profileImage}
                  alt={`${student.firstName} ${student.lastName}`}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
                  <User className="w-10 h-10 text-blue-600" />
                </div>
              )}
            </div>

            {/* Ime i prezime */}
            <div>
              <h3 className="font-semibold text-lg">
                {student.firstName} {student.lastName}
              </h3>
              <p className="text-sm text-muted-foreground">
                {student.parentName}
              </p>
            </div>

            {/* Stepen */}
            <Badge variant="secondary" className="px-3 py-1">
              {student.stepen === 1 && "I Stepen"}
              {student.stepen === 2 && "II Stepen"}
              {student.stepen === 3 && "III Stepen"}
              {student.stepen === 4 && "IV Stepen"}
              {student.stepen === 5 && "V Stepen"}
            </Badge>

            {/* Napredak */}
            <div className="w-full space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Napredak</span>
                <span className="font-medium">{overallProgress}%</span>
              </div>
              <Progress value={overallProgress} className="h-2" />
            </div>

            {/* Značke (badges) - prikaži samo ako postoje */}
            {student.badges.length > 0 && (
              <div className="flex gap-1 flex-wrap justify-center">
                {student.badges.slice(0, 3).map((badge, index) => (
                  <span key={index} className="text-lg" title={badge}>
                    {badge}
                  </span>
                ))}
                {student.badges.length > 3 && (
                  <span className="text-xs text-muted-foreground">
                    +{student.badges.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
