'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { ClassSession, CreateSessionInput, UpdateSessionInput } from '@/types/session';

// TODO: Replace with actual API calls when session API is implemented
// For now, using local state as placeholder
const localSessions: Map<string, ClassSession> = new Map();

function getActiveSessionByRazredId(razredId: string): ClassSession | undefined {
  for (const session of localSessions.values()) {
    if (session.razredId === razredId && session.status === 'active') {
      return session;
    }
  }
  return undefined;
}

function createSession(input: CreateSessionInput): ClassSession {
  const existingSession = getActiveSessionByRazredId(input.razredId);
  if (existingSession) {
    throw new Error('Već postoji aktivna sesija za ovaj razred');
  }

  const newSession: ClassSession = {
    id: `session_${Date.now()}`,
    razredId: input.razredId,
    mualimId: input.mualimId,
    status: 'active',
    startTime: new Date(),
    attendance: [],
    topics: input.topics || [],
    notes: input.notes || '',
    grades: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  localSessions.set(newSession.id, newSession);
  return newSession;
}

function updateSession(sessionId: string, updates: UpdateSessionInput): boolean {
  const session = localSessions.get(sessionId);
  if (!session) return false;

  if (updates.attendance) session.attendance = updates.attendance;
  if (updates.topics) session.topics = updates.topics;
  if (updates.notes !== undefined) session.notes = updates.notes;
  if (updates.grades) session.grades = updates.grades;
  session.updatedAt = new Date();

  localSessions.set(sessionId, session);
  return true;
}

function endSession(sessionId: string): boolean {
  const session = localSessions.get(sessionId);
  if (!session) return false;

  session.status = 'completed';
  session.endTime = new Date();
  session.updatedAt = new Date();
  localSessions.set(sessionId, session);
  return true;
}

function updateAttendance(sessionId: string, studentId: string, present: boolean): boolean {
  const session = localSessions.get(sessionId);
  if (!session) return false;

  const existingIndex = session.attendance.findIndex(a => a.studentId === studentId);
  if (existingIndex >= 0) {
    session.attendance[existingIndex].present = present;
  } else {
    session.attendance.push({ studentId, present });
  }
  session.updatedAt = new Date();
  localSessions.set(sessionId, session);
  return true;
}

function addGradeToSession(sessionId: string, studentId: string, grade: number, comment?: string): boolean {
  const session = localSessions.get(sessionId);
  if (!session) return false;

  session.grades.push({ studentId, grade, comment });
  session.updatedAt = new Date();
  localSessions.set(sessionId, session);
  return true;
}

function addTopicToSession(sessionId: string, topic: string): boolean {
  const session = localSessions.get(sessionId);
  if (!session || session.topics.includes(topic)) return false;

  session.topics.push(topic);
  session.updatedAt = new Date();
  localSessions.set(sessionId, session);
  return true;
}

function removeTopicFromSession(sessionId: string, topic: string): boolean {
  const session = localSessions.get(sessionId);
  if (!session) return false;

  session.topics = session.topics.filter(t => t !== topic);
  session.updatedAt = new Date();
  localSessions.set(sessionId, session);
  return true;
}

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
