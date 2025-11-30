"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StudentCard } from "@/components/shared/StudentCard";
import type { Student } from "@/hooks/useStudents";
import type { Razred } from "@/hooks/useRazredi";
import { Search, Users } from "lucide-react";

interface StudentsTabProps {
  students: Student[];
  razredi: Razred[];
  mualimId: string;
  orgSlug: string;
}

export function StudentsTab({ students, razredi, mualimId, orgSlug }: StudentsTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStepen, setSelectedStepen] = useState<string>("all");
  const [selectedRazred, setSelectedRazred] = useState<string>("all");

  // Filtriraj učenike mualima
  const mualimStudents = students.filter(s => s.mualimId === mualimId);
  const mualimRazredi = razredi.filter(r => r.mualimId === mualimId);

  // Primeni filtere
  const filteredStudents = useMemo(() => {
    return mualimStudents.filter((student) => {
      // Filter po imenu
      const matchesSearch =
        searchQuery === "" ||
        student.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchQuery.toLowerCase());

      // Filter po stepenu
      const matchesStepen =
        selectedStepen === "all" ||
        student.stepen === parseInt(selectedStepen);

      // Filter po razredu
      // Note: Za sada ne možemo filterirati po razredu jer razredi ne dolaze sa studentIds
      // TODO: Dodati RazredStudent relaciju u fetch ili promijeniti logiku
      let matchesRazred = true;
      if (selectedRazred !== "all") {
        // Za sada prikazuj sve dok ne implementiramo RazredStudent relaciju
        matchesRazred = true;
      }

      return matchesSearch && matchesStepen && matchesRazred;
    });
  }, [mualimStudents, searchQuery, selectedStepen, selectedRazred]);

  // Brojanje po stepenima
  const stepenCounts = useMemo(() => {
    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    mualimStudents.forEach(s => {
      counts[s.stepen] = (counts[s.stepen] || 0) + 1;
    });
    return counts;
  }, [mualimStudents]);

  return (
    <div className="space-y-6">
      {/* Header sa statistikom */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Učenici</h2>
          <p className="text-muted-foreground">
            Ukupno {mualimStudents.length} učenika
          </p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="px-3 py-1">
            <Users className="w-4 h-4 mr-1" />
            {filteredStudents.length} prikazano
          </Badge>
        </div>
      </div>

      {/* Filtri i pretraga */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Pretraga */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Pretraži po imenu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Filter po stepenu */}
        <Select value={selectedStepen} onValueChange={setSelectedStepen}>
          <SelectTrigger>
            <SelectValue placeholder="Svi stepeni" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              Svi stepeni ({mualimStudents.length})
            </SelectItem>
            <SelectItem value="1">
              I Stepen ({stepenCounts[1]})
            </SelectItem>
            <SelectItem value="2">
              II Stepen ({stepenCounts[2]})
            </SelectItem>
            <SelectItem value="3">
              III Stepen ({stepenCounts[3]})
            </SelectItem>
            <SelectItem value="4">
              IV Stepen ({stepenCounts[4]})
            </SelectItem>
            <SelectItem value="5">
              V Stepen ({stepenCounts[5]})
            </SelectItem>
          </SelectContent>
        </Select>

        {/* Filter po razredu */}
        <Select value={selectedRazred} onValueChange={setSelectedRazred}>
          <SelectTrigger>
            <SelectValue placeholder="Svi razredi" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              Svi razredi
            </SelectItem>
            {mualimRazredi.map((razred) => (
              <SelectItem key={razred.id} value={razred.id}>
                {razred.naziv}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Brzi filtri - badges */}
      <div className="flex gap-2 flex-wrap">
        <Button
          variant={selectedStepen === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedStepen("all")}
        >
          Svi
        </Button>
        {[1, 2, 3, 4, 5].map((stepen) => (
          <Button
            key={stepen}
            variant={selectedStepen === stepen.toString() ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedStepen(stepen.toString())}
          >
            {stepen === 1 && "I"}
            {stepen === 2 && "II"}
            {stepen === 3 && "III"}
            {stepen === 4 && "IV"}
            {stepen === 5 && "V"} Stepen
            <Badge variant="secondary" className="ml-2">
              {stepenCounts[stepen]}
            </Badge>
          </Button>
        ))}
      </div>

      {/* Lista učenika */}
      {filteredStudents.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <Users className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">Nema učenika</h3>
          <p className="text-muted-foreground">
            {searchQuery || selectedStepen !== "all" || selectedRazred !== "all"
              ? "Pokušajte promijeniti filtere pretrage."
              : "Trenutno nema učenika za prikaz."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              orgSlug={orgSlug}
              viewerRole="mualim"
            />
          ))}
        </div>
      )}
    </div>
  );
}
