"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getOrganizationBySlug, getMembershipByUserAndOrg, getUserById } from "@mekteb/shared";
import { LoadingSpinner } from "@/components/LoadingSpinner";

export default function OrgRolePage() {
  const params = useParams();
  const router = useRouter();
  const [isValidating, setIsValidating] = useState(true);

  const slug = params.slug as string;
  const role = params.role as string;

  useEffect(() => {
    // Validate organization and user access
    const validateAccess = () => {
      try {
        // Get session from cookie
        const cookies = document.cookie.split(';');
        const sessionCookie = cookies.find(c => c.trim().startsWith('mekteb_auth_session='));

        if (!sessionCookie) {
          router.push('/login');
          return;
        }

        const sessionData = JSON.parse(sessionCookie.split('=')[1]);
        const { userId, organizationSlug, role: userRole } = sessionData;

        // Validate organization exists
        const organization = getOrganizationBySlug(slug);
        if (!organization) {
          router.push('/login');
          return;
        }

        // Validate user has access
        const user = getUserById(userId);
        if (!user) {
          router.push('/login');
          return;
        }

        const membership = getMembershipByUserAndOrg(userId, organization.id);
        if (!membership) {
          router.push('/login');
          return;
        }

        // Validate role matches
        if (membership.role !== role) {
          router.push(`/org/${slug}/${membership.role}`);
          return;
        }

        // All validation passed - redirect to appropriate dashboard
        // This will be replaced with actual dashboard pages
        setIsValidating(false);

        // For now, show welcome message
        // In future, this will render the actual dashboard component
      } catch (error) {
        console.error('Validation error:', error);
        router.push('/login');
      }
    };

    validateAccess();
  }, [slug, role, router]);

  if (isValidating) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold mb-4">
            Dobrodošli na {role} Dashboard
          </h1>
          <p className="text-gray-600 mb-4">
            Organizacija: {slug}
          </p>
          <p className="text-sm text-gray-500">
            Ova stranica će biti razvijena sa svim funkcionalnostima za {role} ulogu.
          </p>

          <div className="mt-6">
            <button
              onClick={() => {
                document.cookie = 'mekteb_auth_session=; path=/; max-age=0';
                router.push('/login');
              }}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Odjavi se
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
