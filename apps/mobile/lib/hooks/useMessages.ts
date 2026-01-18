import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { MobileMessage } from "@/lib/types";

/**
 * API Response types - matches /mobile/messages endpoint
 */
interface MessagesApiResponse {
  messages: MobileMessage[];
  meta: {
    total: number;
    unread: number;
  };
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
      const response = await api.get<MessagesApiResponse>("/mobile/messages");
      return response; // returns { messages, meta }
    },
  });
};

/**
 * Hook to fetch unread message count
 * Uses the main messages endpoint and extracts unread from meta
 */
export const useUnreadMessagesCount = () => {
  return useQuery({
    queryKey: ["messages", "unread-count"],
    queryFn: async () => {
      const response = await api.get<MessagesApiResponse>("/mobile/messages");
      return response.meta.unread;
    },
    // Refetch more frequently for badge updates
    staleTime: 1000 * 60, // 1 minute
  });
};

/**
 * Hook to fetch a single message by ID
 * NOTE: Uses main messages endpoint and filters by ID since individual endpoint doesn't exist
 * @param id - Message ID
 */
export const useMessage = (id: number) => {
  return useQuery({
    queryKey: ["message", id],
    queryFn: async () => {
      const response = await api.get<MessagesApiResponse>("/mobile/messages");
      const message = response.messages.find((m) => m.id === id);
      if (!message) {
        throw new Error("Message not found");
      }
      return message;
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
        `/mobile/messages/${messageId}/read`
      );
      return response;
    },
    onSuccess: (_, messageId) => {
      // Update the message in cache
      queryClient.setQueryData<MessagesApiResponse>(["messages"], (old) => {
        if (!old) return old;
        return {
          ...old,
          meta: {
            ...old.meta,
            unread: Math.max(0, old.meta.unread - 1),
          },
          messages: old.messages.map((msg) =>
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
 * NOTE: Temporarily disabled - endpoint /mobile/messages/read-all does not exist
 */
// export const useMarkAllMessagesRead = () => {
//   const queryClient = useQueryClient();
//
//   return useMutation({
//     mutationFn: async () => {
//       const response = await api.patch<{ success: boolean }>(
//         "/mobile/messages/read-all"
//       );
//       return response;
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["messages"] });
//       queryClient.invalidateQueries({ queryKey: ["messages", "unread-count"] });
//     },
//   });
// };

/**
 * Hook to delete a message
 * NOTE: Temporarily disabled - endpoint /mobile/messages/:id DELETE does not exist
 */
// export const useDeleteMessage = () => {
//   const queryClient = useQueryClient();
//
//   return useMutation({
//     mutationFn: async (messageId: number) => {
//       const response = await api.delete<{ success: boolean }>(
//         `/mobile/messages/${messageId}`
//       );
//       return response;
//     },
//     onSuccess: (_, messageId) => {
//       // Remove from cache
//       queryClient.setQueryData<MessagesApiResponse>(["messages"], (old) => {
//         if (!old) return old;
//         return {
//           ...old,
//           messages: old.messages.filter((msg) => msg.id !== messageId),
//         };
//       });
//
//       queryClient.invalidateQueries({ queryKey: ["messages"] });
//     },
//   });
// };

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
