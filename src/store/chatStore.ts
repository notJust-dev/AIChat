import * as Crypto from "expo-crypto";
import Storage from "expo-sqlite/kv-store";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
};

export type Chat = {
  id: string;
  name: string;
  createdAt: number;
  messages: Message[];
};

type ChatState = {
  chats: Record<string, Chat>;
  createChat: (firstMessage: string) => string;
  addMessage: (chatId: string, role: Message["role"], content: string) => void;
};

const sqliteStorage = {
  getItem: (name: string) => Storage.getItem(name),
  setItem: (name: string, value: string) => Storage.setItem(name, value),
  removeItem: (name: string) => Storage.removeItem(name),
};

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      chats: {},
      createChat: (firstMessage) => {
        const id = Crypto.randomUUID();
        const now = Date.now();
        const chat: Chat = {
          id,
          name: firstMessage.slice(0, 50),
          createdAt: now,
          messages: [
            {
              id: Crypto.randomUUID(),
              role: "user",
              content: firstMessage,
              createdAt: now,
            },
          ],
        };
        set((state) => ({ chats: { ...state.chats, [id]: chat } }));
        return id;
      },
      addMessage: (chatId, role, content) => {
        set((state) => {
          const chat = state.chats[chatId];
          if (!chat) return state;
          const message: Message = {
            id: Crypto.randomUUID(),
            role,
            content,
            createdAt: Date.now(),
          };
          return {
            chats: {
              ...state.chats,
              [chatId]: { ...chat, messages: [...chat.messages, message] },
            },
          };
        });
      },
    }),
    {
      name: "chat-store",
      storage: createJSONStorage(() => sqliteStorage),
    }
  )
);
