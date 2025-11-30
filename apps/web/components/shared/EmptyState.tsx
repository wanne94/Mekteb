"use client";

import { type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
  variant?: "default" | "card" | "dashed";
}

/**
 * Reusable komponenta za prikaz praznog stanja
 *
 * @example
 * <EmptyState
 *   icon={UserX}
 *   title="Nema učenika"
 *   description="Dodajte učenike da biste započeli sa radom"
 *   action={<Button>Dodaj učenika</Button>}
 * />
 */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  variant = "dashed",
}: EmptyStateProps) {
  const content = (
    <div className="text-center py-12">
      <Icon className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground mb-4">{description}</p>
      {action}
    </div>
  );

  if (variant === "card") {
    return (
      <Card>
        <CardContent>{content}</CardContent>
      </Card>
    );
  }

  if (variant === "dashed") {
    return (
      <div className="border-2 border-dashed rounded-lg">{content}</div>
    );
  }

  return content;
}
