'use client';

import { Button } from '@/components/ui/button';
import { Square } from 'lucide-react';

interface EndClassButtonProps {
  onEndClass: () => void;
  disabled?: boolean;
}

/**
 * Dugme za završetak časa
 * Prikazuje se tokom aktivne sesije
 */
export function EndClassButton({
  onEndClass,
  disabled = false,
}: EndClassButtonProps) {
  return (
    <Button
      onClick={onEndClass}
      disabled={disabled}
      variant="destructive"
      size="lg"
      className="w-full sm:w-auto"
    >
      <Square className="mr-2 h-5 w-5" />
      Završi čas
    </Button>
  );
}
