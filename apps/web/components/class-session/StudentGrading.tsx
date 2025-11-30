'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import type { StudentGrade } from '@/types/session';
import { Award } from 'lucide-react';

// Generički student tip koji radi sa oba izvora (shared i API)
interface StudentBase {
  id: string | number;
  firstName: string;
  lastName: string;
}

interface StudentGradingProps {
  students: StudentBase[];
  grades: StudentGrade[];
  onAddGrade: (studentId: string, grade: number, comment?: string) => void;
  readonly?: boolean;
}

/**
 * Komponenta za ocjenjivanje učenika tokom časa
 * Omogućava dodavanje ocjena i komentara
 */
export function StudentGrading({
  students,
  grades,
  onAddGrade,
  readonly = false,
}: StudentGradingProps) {
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [selectedGrade, setSelectedGrade] = useState<string>('');
  const [comment, setComment] = useState('');

  const handleAddGrade = () => {
    if (selectedStudentId && selectedGrade) {
      onAddGrade(selectedStudentId, parseInt(selectedGrade), comment || undefined);
      setSelectedStudentId('');
      setSelectedGrade('');
      setComment('');
    }
  };

  const getStudentName = (studentId: string): string => {
    const idStr = studentId.replace('ucenik_', '');
    const student = students.find(s => String(s.id) === idStr);
    return student ? `${student.firstName} ${student.lastName}` : 'Nepoznat učenik';
  };

  const getGradeColor = (grade: number): string => {
    if (grade === 5) return 'bg-green-500';
    if (grade === 4) return 'bg-blue-500';
    if (grade === 3) return 'bg-yellow-500';
    if (grade === 2) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Award className="h-5 w-5" />
          Ocjene učenika
        </CardTitle>
        <CardDescription>
          {grades.length === 0
            ? 'Dodajte ocjene učenicima za učestvovanje na času'
            : `${grades.length} ${grades.length === 1 ? 'ocjena' : 'ocjene'}`}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!readonly && (
          <div className="space-y-3 rounded-lg border p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="student-select">Učenik</Label>
                <Select value={selectedStudentId} onValueChange={setSelectedStudentId}>
                  <SelectTrigger id="student-select">
                    <SelectValue placeholder="Izaberite učenika" />
                  </SelectTrigger>
                  <SelectContent>
                    {students.map((student) => (
                      <SelectItem key={student.id} value={`ucenik_${student.id}`}>
                        {student.firstName} {student.lastName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="grade-select">Ocjena</Label>
                <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                  <SelectTrigger id="grade-select">
                    <SelectValue placeholder="Izaberite ocjenu" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 - Odličan</SelectItem>
                    <SelectItem value="4">4 - Vrlo dobar</SelectItem>
                    <SelectItem value="3">3 - Dobar</SelectItem>
                    <SelectItem value="2">2 - Dovoljan</SelectItem>
                    <SelectItem value="1">1 - Nedovoljan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="grade-comment">Komentar (opciono)</Label>
              <Textarea
                id="grade-comment"
                placeholder="Dodajte komentar uz ocjenu..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={2}
              />
            </div>

            <Button
              onClick={handleAddGrade}
              disabled={!selectedStudentId || !selectedGrade}
              className="w-full"
            >
              Dodaj ocjenu
            </Button>
          </div>
        )}

        {grades.length > 0 && (
          <div className="space-y-2">
            <Label>Date ocjene</Label>
            <div className="space-y-2">
              {grades.map((gradeRecord, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between rounded-lg border p-3"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">
                        {getStudentName(gradeRecord.studentId)}
                      </span>
                      <Badge className={getGradeColor(gradeRecord.grade)}>
                        {gradeRecord.grade}
                      </Badge>
                    </div>
                    {gradeRecord.comment && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {gradeRecord.comment}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {grades.length === 0 && readonly && (
          <p className="text-sm text-muted-foreground">
            Nisu date ocjene tokom ovog časa
          </p>
        )}
      </CardContent>
    </Card>
  );
}
