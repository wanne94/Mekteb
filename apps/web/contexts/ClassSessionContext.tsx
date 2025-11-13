'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { ClassSession } from '@mekteb/shared';
import {
  getActiveSessionByRazredId,
  createSession,
  updateSession,
  endSession,
  updateAttendance,
  addGradeToSession,
  addTopicToSession,
  removeTopicFromSession,
} from '@mekteb/shared';

interface ClassSessionContextValue {
  activeSession: ClassSession | null;
  isLoading: boolean;
  startClass: (razredId: string, mualimId: string) => void;
  endClass: () => void;
  toggleAttendance: (studentId: string, present: boolean) => void;
  addTopic: (topic: string) => void;
  removeTopic: (topic: string) => void;
  updateNotes: (notes: string) => void;
  addGrade: (studentId: string, grade: number, comment?: string) => void;
  refreshSession: () => void;
}

const ClassSessionContext = createContext<ClassSessionContextValue | undefined>(undefined);

interface ClassSessionProviderProps {
  children: React.ReactNode;
  razredId: string;
}

/**
 * Context Provider za upravljanje sesijama časa
 * Enkapsulira svu logiku oko početka, ažuriranja i završetka časa
 */
export function ClassSessionProvider({ children, razredId }: ClassSessionProviderProps) {
  const [activeSession, setActiveSession] = useState<ClassSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Učitaj aktivnu sesiju pri mount-u
  const loadActiveSession = useCallback(() => {
    setIsLoading(true);
    const session = getActiveSessionByRazredId(razredId);
    setActiveSession(session || null);
    setIsLoading(false);
  }, [razredId]);

  useEffect(() => {
    loadActiveSession();
  }, [loadActiveSession]);

  const startClass = useCallback(
    (razredId: string, mualimId: string) => {
      try {
        const newSession = createSession({ razredId, mualimId });
        setActiveSession(newSession);
      } catch (error) {
        console.error('Greška pri pokretanju časa:', error);
        alert('Greška: ' + (error as Error).message);
      }
    },
    []
  );

  const endClass = useCallback(() => {
    if (!activeSession) return;

    const success = endSession(activeSession.id);
    if (success) {
      setActiveSession(null);
    }
  }, [activeSession]);

  const toggleAttendance = useCallback(
    (studentId: string, present: boolean) => {
      if (!activeSession) return;

      const success = updateAttendance(activeSession.id, studentId, present);
      if (success) {
        loadActiveSession();
      }
    },
    [activeSession, loadActiveSession]
  );

  const addTopic = useCallback(
    (topic: string) => {
      if (!activeSession) return;

      const success = addTopicToSession(activeSession.id, topic);
      if (success) {
        loadActiveSession();
      }
    },
    [activeSession, loadActiveSession]
  );

  const removeTopic = useCallback(
    (topic: string) => {
      if (!activeSession) return;

      const success = removeTopicFromSession(activeSession.id, topic);
      if (success) {
        loadActiveSession();
      }
    },
    [activeSession, loadActiveSession]
  );

  const updateNotes = useCallback(
    (notes: string) => {
      if (!activeSession) return;

      const success = updateSession(activeSession.id, { notes });
      if (success) {
        loadActiveSession();
      }
    },
    [activeSession, loadActiveSession]
  );

  const addGrade = useCallback(
    (studentId: string, grade: number, comment?: string) => {
      if (!activeSession) return;

      const success = addGradeToSession(activeSession.id, studentId, grade, comment);
      if (success) {
        loadActiveSession();
      }
    },
    [activeSession, loadActiveSession]
  );

  const refreshSession = useCallback(() => {
    loadActiveSession();
  }, [loadActiveSession]);

  const value: ClassSessionContextValue = {
    activeSession,
    isLoading,
    startClass,
    endClass,
    toggleAttendance,
    addTopic,
    removeTopic,
    updateNotes,
    addGrade,
    refreshSession,
  };

  return (
    <ClassSessionContext.Provider value={value}>
      {children}
    </ClassSessionContext.Provider>
  );
}

/**
 * Hook za korištenje ClassSession context-a
 */
export function useClassSession() {
  const context = useContext(ClassSessionContext);
  if (context === undefined) {
    throw new Error('useClassSession mora biti korišten unutar ClassSessionProvider-a');
  }
  return context;
}
