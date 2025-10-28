'use client';

import { useState, useEffect } from 'react';
import { getCurrentUserProfile, getCurrentSession } from '@/lib/auth/mockAuth';

/**
 * Hook for accessing current authenticated user
 * Wraps mockAuth for easier usage in components
 */
export function useAuth() {
  const [user, setUser] = useState<ReturnType<typeof getCurrentUserProfile>>(null);
  const [session, setSession] = useState<ReturnType<typeof getCurrentSession>>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const currentSession = getCurrentSession();
      const currentUser = getCurrentUserProfile();
      setSession(currentSession);
      setUser(currentUser);
    } catch (error) {
      console.error('Failed to get current user:', error);
      setSession(null);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const isAuthenticated = session !== null;

  return {
    user,
    session,
    isLoading,
    isAuthenticated,
  };
}
