'use client';

import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

interface StartClassButtonProps {
  razredId: string;
  onStartClass: () => void;
  disabled?: boolean;
}

/**
 * Dugme za početak časa
 * Prikazuje se kada nema aktivne sesije
 */
export function StartClassButton({
  onStartClass,
  disabled = false,
}: StartClassButtonProps) {
  return (
    <Button
      onClick={onStartClass}
      disabled={disabled}
      size="lg"
      className="w-full sm:w-auto"
    >
      <Play className="mr-2 h-5 w-5" />
      Započni čas
    </Button>
  );
}
