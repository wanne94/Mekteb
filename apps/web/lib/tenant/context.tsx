'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { TenantContext as TenantContextType, OrganizationRole } from '@mekteb/shared/types';

interface TenantProviderProps {
  children: React.ReactNode;
  initialContext?: TenantContextType | null;
}

interface TenantContextValue {
  tenantContext: TenantContextType | null;
  setTenantContext: (context: TenantContextType | null) => void;
  clearTenantContext: () => void;
  isLoading: boolean;
}

const TenantContext = createContext<TenantContextValue | undefined>(undefined);

const TENANT_STORAGE_KEY = 'mekteb_active_tenant';

export function TenantProvider({ children, initialContext = null }: TenantProviderProps) {
  const [tenantContext, setTenantContextState] = useState<TenantContextType | null>(initialContext);
  const [isLoading, setIsLoading] = useState(true);

  // Load tenant context from localStorage on mount
  useEffect(() => {
    const loadTenantContext = () => {
      try {
        const stored = localStorage.getItem(TENANT_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          setTenantContextState(parsed);
        }
      } catch (error) {
        console.error('Failed to load tenant context from localStorage:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadTenantContext();
  }, []);

  const setTenantContext = (context: TenantContextType | null) => {
    setTenantContextState(context);
    if (context) {
      try {
        localStorage.setItem(TENANT_STORAGE_KEY, JSON.stringify(context));
      } catch (error) {
        console.error('Failed to save tenant context to localStorage:', error);
      }
    } else {
      localStorage.removeItem(TENANT_STORAGE_KEY);
    }
  };

  const clearTenantContext = () => {
    setTenantContextState(null);
    localStorage.removeItem(TENANT_STORAGE_KEY);
  };

  const value: TenantContextValue = {
    tenantContext,
    setTenantContext,
    clearTenantContext,
    isLoading,
  };

  return <TenantContext.Provider value={value}>{children}</TenantContext.Provider>;
}

export function useTenantContext() {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error('useTenantContext must be used within a TenantProvider');
  }
  return context;
}

// Helper hooks for specific use cases
export function useCurrentOrganization() {
  const { tenantContext } = useTenantContext();
  return {
    organizationId: tenantContext?.organization_id,
    organizationSlug: tenantContext?.organization_slug,
    organizationName: tenantContext?.organization_name,
  };
}

export function useCurrentUserRole(): OrganizationRole | null {
  const { tenantContext } = useTenantContext();
  return tenantContext?.user_role || null;
}

export function useIsModerator(): boolean {
  const { tenantContext } = useTenantContext();
  return tenantContext?.user_role === 'moderator';
}

export function useIsMualim(): boolean {
  const { tenantContext } = useTenantContext();
  return tenantContext?.user_role === 'mualim';
}

export function useIsParent(): boolean {
  const { tenantContext } = useTenantContext();
  return tenantContext?.user_role === 'parent';
}

export function useIsStudent(): boolean {
  const { tenantContext } = useTenantContext();
  return tenantContext?.user_role === 'student';
}
