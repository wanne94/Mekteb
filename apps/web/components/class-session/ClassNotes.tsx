'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { FileText } from 'lucide-react';

interface ClassNotesProps {
  notes: string;
  onNotesChange: (notes: string) => void;
  readonly?: boolean;
}

/**
 * Komponenta za bilješke o času
 * Omogućava mualimima da dodaju napomene o toku časa
 */
export function ClassNotes({
  notes,
  onNotesChange,
  readonly = false,
}: ClassNotesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Bilješke o času
        </CardTitle>
        <CardDescription>
          Dodajte napomene o toku časa, ponašanju učenika ili posebnim dešavanjima
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder="Unesite bilješke o času..."
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          disabled={readonly}
          rows={6}
          className="resize-none"
        />
      </CardContent>
    </Card>
  );
}
