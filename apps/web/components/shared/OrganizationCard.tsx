import Image from "next/image";
import { BookOpen, School, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Organization } from "@/hooks/useOrganizations";

interface OrganizationCardProps {
  organization: Organization;
  isEnabled: boolean;
  onSelect: () => void;
}

export function OrganizationCard({
  organization,
  isEnabled,
  onSelect,
}: OrganizationCardProps) {
  // Funkcija za odabir ikone zavisno od organizacije
  const getOrganizationIcon = () => {
    if (organization.slug === "mekteb-a") {
      return <School className="w-12 h-12 text-white" strokeWidth={2.5} />;
    }
    if (organization.slug === "mekteb-b") {
      return <Building2 className="w-12 h-12 text-white" strokeWidth={2.5} />;
    }
    return <BookOpen className="w-12 h-12 text-white" strokeWidth={2.5} />;
  };

  return (
    <Card
      className={`relative transition-all ${
        isEnabled
          ? "hover:shadow-lg cursor-pointer border-primary/50"
          : "opacity-60 cursor-not-allowed bg-muted/50"
      }`}
    >
      {!isEnabled && (
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            Uskoro dostupne
          </Badge>
        </div>
      )}

      <CardHeader className="space-y-4">
        {/* Logo */}
        <div className="flex justify-center">
          {organization.logo ? (
            <Image
              src={organization.logo}
              alt={`${organization.name} Logo`}
              width={80}
              height={80}
              className="rounded-full shadow-md object-cover"
              priority
            />
          ) : (
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-4 rounded-full shadow-md">
              {getOrganizationIcon()}
            </div>
          )}
        </div>

        {/* Organization Info */}
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-900">
            {organization.name}
          </h3>
        </div>
      </CardHeader>

      <CardContent>
        {isEnabled ? (
          <Button onClick={onSelect} className="w-full">
            Odaberi organizaciju
          </Button>
        ) : (
          <Button disabled className="w-full">
            Nije dostupna
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
