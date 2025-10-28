import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Organization } from "@mekteb/shared";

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

      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {organization.name}
            </h3>
            <div className="flex items-center text-sm text-gray-600">
              <svg
                className="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>
                {organization.city}, {organization.country}
              </span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {organization.address && (
          <p className="text-sm text-gray-600 mb-4">{organization.address}</p>
        )}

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
