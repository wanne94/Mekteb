import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { MobileMessage, CreateMessageInput } from "@/lib/types";

/**
 * API Response types
 */
interface ParentMessagesResponse {
  success: boolean;
  data: MobileMessage[];
  unreadCount: number;
}

interface MessageDetailResponse {
  success: boolean;
  data: MobileMessage;
}

interface SendMessageResponse {
  success: boolean;
  data: MobileMessage;
}

/**
 * Hook to fetch parent messages
 * @param childId - Optional child ID to filter by
 */
export const useParentMessages = (childId?: number) => {
  return useQuery({
    queryKey: ["parent", "messages", { childId }],
    queryFn: async () => {
      const params: Record<string, number> = {};
      if (childId) params.childId = childId;

      const response = await api.get<ParentMessagesResponse>(
        "/mobile/roditelj/messages",
        params
      );
      return response;
    },
  });
};

/**
 * Hook to fetch a single message by ID
 * @param id - Message ID
 */
export const useParentMessage = (id: number) => {
  return useQuery({
    queryKey: ["parent", "message", id],
    queryFn: async () => {
      const response = await api.get<MessageDetailResponse>(
        `/mobile/roditelj/messages/${id}`
      );
      return response.data;
    },
    enabled: !!id,
  });
};

/**
 * Hook to mark a message as read
 */
export const useMarkParentMessageRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (messageId: number) => {
      const response = await api.patch<{ success: boolean }>(
        `/mobile/roditelj/messages/${messageId}/read`
      );
      return response;
    },
    onSuccess: (_, messageId) => {
      // Update the message in cache
      queryClient.setQueryData<ParentMessagesResponse>(
        ["parent", "messages", {}],
        (old) => {
          if (!old) return old;
          return {
            ...old,
            unreadCount: Math.max(0, old.unreadCount - 1),
            data: old.data.map((msg) =>
              msg.id === messageId ? { ...msg, read: true } : msg
            ),
          };
        }
      );

      // Invalidate for fresh data
      queryClient.invalidateQueries({ queryKey: ["parent", "message", messageId] });
      queryClient.invalidateQueries({ queryKey: ["parent", "messages"] });
    },
  });
};

/**
 * Hook to send a new message
 */
export const useSendMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateMessageInput) => {
      const response = await api.post<SendMessageResponse>(
        "/mobile/roditelj/messages",
        input
      );
      return response;
    },
    onSuccess: () => {
      // Invalidate messages to show new message
      queryClient.invalidateQueries({ queryKey: ["parent", "messages"] });
    },
  });
};

/**
 * Hook to get unread messages count
 */
export const useParentUnreadMessagesCount = () => {
  return useQuery({
    queryKey: ["parent", "messages", "unread-count"],
    queryFn: async () => {
      const response = await api.get<{ count: number }>(
        "/mobile/roditelj/messages/unread-count"
      );
      return response.count;
    },
    staleTime: 1000 * 60, // 1 minute
  });
};
