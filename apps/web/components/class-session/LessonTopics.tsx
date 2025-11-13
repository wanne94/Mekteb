'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Plus, X } from 'lucide-react';

interface LessonTopicsProps {
  topics: string[];
  onAddTopic: (topic: string) => void;
  onRemoveTopic: (topic: string) => void;
  readonly?: boolean;
}

/**
 * Komponenta za upravljanje temama/lekcijama časa
 * Omogućava dodavanje i uklanjanje tema
 */
export function LessonTopics({
  topics,
  onAddTopic,
  onRemoveTopic,
  readonly = false,
}: LessonTopicsProps) {
  const [newTopic, setNewTopic] = useState('');

  const handleAddTopic = () => {
    if (newTopic.trim()) {
      onAddTopic(newTopic.trim());
      setNewTopic('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTopic();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="h-5 w-5" />
          Teme časa
        </CardTitle>
        <CardDescription>
          {topics.length === 0
            ? 'Dodajte teme koje ćete obrađivati'
            : `${topics.length} ${topics.length === 1 ? 'tema' : 'teme'}`}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!readonly && (
          <div className="flex gap-2">
            <Input
              placeholder="Unesite temu (npr. Uvod u teuhid)"
              value={newTopic}
              onChange={(e) => setNewTopic(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <Button onClick={handleAddTopic} size="icon">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        )}

        {topics.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {topics.map((topic, index) => (
              <Badge key={index} variant="secondary" className="px-3 py-1.5 text-sm">
                {topic}
                {!readonly && (
                  <button
                    onClick={() => onRemoveTopic(topic)}
                    className="ml-2 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </Badge>
            ))}
          </div>
        )}

        {topics.length === 0 && readonly && (
          <p className="text-sm text-muted-foreground">Nisu definisane teme za ovaj čas</p>
        )}
      </CardContent>
    </Card>
  );
}
