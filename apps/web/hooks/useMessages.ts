/**
 * useMessages Hook
 *
 * Custom hook za upravljanje porukama (messages)
 * Koristi API client za fetch, create, mark as read i delete operations
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import { apiClient, ApiError } from '../lib/api/client';
import type { Message } from '../lib/generated/prisma';

export interface UseMessagesOptions {
  organizationId: string;
  userId?: string;
  fromUserId?: string;
  toUserId?: string;
  read?: boolean;
  autoFetch?: boolean;
}

export interface CreateMessageInput {
  organizationId: string;
  fromUserId: string;
  toUserId: string;
  title: string;
  content: string;
}

export interface UseMessagesReturn {
  messages: Message[];
  loading: boolean;
  error: string | null;
  fetchMessages: () => Promise<void>;
  sendMessage: (data: CreateMessageInput) => Promise<Message | null>;
  markAsRead: (messageId: string) => Promise<void>;
  deleteMessage: (messageId: string) => Promise<void>;
  refresh: () => Promise<void>;
}

/**
 * Hook za upravljanje porukama
 */
export function useMessages(options: UseMessagesOptions): UseMessagesReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { organizationId, userId, fromUserId, toUserId, read, autoFetch = true } = options;

  /**
   * Fetch messages from API
   */
  const fetchMessages = useCallback(async () => {
    if (!organizationId) {
      setError('organizationId is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const params: Record<string, string | boolean> = {
        organizationId,
      };

      if (userId) params.userId = userId;
      if (fromUserId) params.fromUserId = fromUserId;
      if (toUserId) params.toUserId = toUserId;
      if (read !== undefined) params.read = read;

      const data = await apiClient.get<Message[]>('/messages', params);
      setMessages(data);
    } catch (err) {
      const errorMessage = err instanceof ApiError ? err.message : 'Failed to fetch messages';
      setError(errorMessage);
      console.error('Error fetching messages:', err);
    } finally {
      setLoading(false);
    }
  }, [organizationId, userId, fromUserId, toUserId, read]);

  /**
   * Send new message
   */
  const sendMessage = useCallback(
    async (data: CreateMessageInput): Promise<Message | null> => {
      setLoading(true);
      setError(null);

      try {
        const newMessage = await apiClient.post<Message>('/messages', data);

        // Dodaj novu poruku u listu
        setMessages((prev) => [newMessage, ...prev]);

        return newMessage;
      } catch (err) {
        const errorMessage = err instanceof ApiError ? err.message : 'Failed to send message';
        setError(errorMessage);
        console.error('Error sending message:', err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Mark message as read
   */
  const markAsRead = useCallback(
    async (messageId: string) => {
      setError(null);

      try {
        await apiClient.put<Message>(
          `/messages/${messageId}/read`,
          undefined,
        );

        // Ažuriraj local state
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === messageId ? { ...msg, read: true } : msg
          )
        );
      } catch (err) {
        const errorMessage = err instanceof ApiError ? err.message : 'Failed to mark message as read';
        setError(errorMessage);
        console.error('Error marking message as read:', err);
      }
    },
    []
  );

  /**
   * Delete message
   */
  const deleteMessage = useCallback(
    async (messageId: string) => {
      setError(null);

      try {
        await apiClient.delete(`/messages/${messageId}`, {
          organizationId,
        });

        // Ukloni poruku iz liste
        setMessages((prev) => prev.filter((msg) => msg.id !== messageId));
      } catch (err) {
        const errorMessage = err instanceof ApiError ? err.message : 'Failed to delete message';
        setError(errorMessage);
        console.error('Error deleting message:', err);
      }
    },
    [organizationId]
  );

  /**
   * Refresh messages (alias for fetchMessages)
   */
  const refresh = useCallback(async () => {
    await fetchMessages();
  }, [fetchMessages]);

  /**
   * Auto-fetch on mount if enabled
   */
  useEffect(() => {
    if (autoFetch) {
      fetchMessages();
    }
  }, [autoFetch, fetchMessages]);

  return {
    messages,
    loading,
    error,
    fetchMessages,
    sendMessage,
    markAsRead,
    deleteMessage,
    refresh,
  };
}
