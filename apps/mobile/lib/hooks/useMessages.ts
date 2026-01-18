import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { MobileMessage } from "@/lib/types";

/**
 * API Response types
 */
interface MessagesResponse {
  success: boolean;
  data: MobileMessage[];
  unreadCount: number;
}

interface MessageDetailResponse {
  success: boolean;
  data: MobileMessage;
}

/**
 * Hook to fetch all messages
 */
export const useMessages = () => {
  return useQuery({
    queryKey: ["messages"],
    queryFn: async () => {
      const response = await api.get<MessagesResponse>("/mobile/dijete/messages");
      return response;
    },
  });
};

/**
 * Hook to fetch unread message count
 */
export const useUnreadMessagesCount = () => {
  return useQuery({
    queryKey: ["messages", "unread-count"],
    queryFn: async () => {
      const response = await api.get<{ count: number }>(
        "/mobile/dijete/messages/unread-count"
      );
      return response.count;
    },
    // Refetch more frequently for badge updates
    staleTime: 1000 * 60, // 1 minute
  });
};

/**
 * Hook to fetch a single message by ID
 * @param id - Message ID
 */
export const useMessage = (id: number) => {
  return useQuery({
    queryKey: ["message", id],
    queryFn: async () => {
      const response = await api.get<MessageDetailResponse>(
        `/mobile/dijete/messages/${id}`
      );
      return response.data;
    },
    enabled: !!id,
  });
};

/**
 * Hook to mark a message as read
 */
export const useMarkMessageRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (messageId: number) => {
      const response = await api.patch<{ success: boolean }>(
        `/mobile/dijete/messages/${messageId}/read`
      );
      return response;
    },
    onSuccess: (_, messageId) => {
      // Update the message in cache
      queryClient.setQueryData<MessagesResponse>(["messages"], (old) => {
        if (!old) return old;
        return {
          ...old,
          unreadCount: Math.max(0, old.unreadCount - 1),
          data: old.data.map((msg) =>
            msg.id === messageId ? { ...msg, read: true } : msg
          ),
        };
      });

      // Also invalidate for fresh data
      queryClient.invalidateQueries({ queryKey: ["message", messageId] });
      queryClient.invalidateQueries({ queryKey: ["messages", "unread-count"] });
    },
  });
};

/**
 * Hook to mark all messages as read
 */
export const useMarkAllMessagesRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const response = await api.patch<{ success: boolean }>(
        "/mobile/dijete/messages/read-all"
      );
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
      queryClient.invalidateQueries({ queryKey: ["messages", "unread-count"] });
    },
  });
};

/**
 * Hook to delete a message
 */
export const useDeleteMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (messageId: number) => {
      const response = await api.delete<{ success: boolean }>(
        `/mobile/dijete/messages/${messageId}`
      );
      return response;
    },
    onSuccess: (_, messageId) => {
      // Remove from cache
      queryClient.setQueryData<MessagesResponse>(["messages"], (old) => {
        if (!old) return old;
        return {
          ...old,
          data: old.data.filter((msg) => msg.id !== messageId),
        };
      });

      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
  });
};

/**
 * Send message request body
 */
interface SendStudentMessageRequest {
  title: string;
  content: string;
}

/**
 * Sent message response
 */
interface SentMessageResponse {
  id: string;
  toUserId: string;
  title: string;
  content: string;
  createdAt: string;
  recipient: {
    id: string;
    firstName: string;
    lastName: string;
  };
}

/**
 * Hook to send a message from student to their mualim
 * The mualim is automatically determined based on student's assignment
 */
export const useSendStudentMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: SendStudentMessageRequest) => {
      const response = await api.post<SentMessageResponse>(
        "/mobile/messages/student-send",
        data
      );
      return response;
    },
    onSuccess: () => {
      // Invalidate messages to refresh the list
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
  });
};
