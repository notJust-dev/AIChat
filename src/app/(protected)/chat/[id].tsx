import { MessageInput } from "@/components/chat/MessageInput";
import { MessageList } from "@/components/chat/MessageList";
import { useChatStore } from "@/store/chatStore";
import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet } from "react-native";
import { useReanimatedKeyboardAnimation } from "react-native-keyboard-controller";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ApiMessage = { role: "user" | "assistant"; content: string };

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const isNew = id === "new";

  const chat = useChatStore((s) => (isNew ? undefined : s.chats[id]));
  const createChat = useChatStore((s) => s.createChat);
  const addMessage = useChatStore((s) => s.addMessage);

  const messages = chat?.messages ?? [];

  const insets = useSafeAreaInsets();
  const { height } = useReanimatedKeyboardAnimation();

  const animatedStyle = useAnimatedStyle(() => ({
    paddingBottom: Math.max(insets.bottom, -height.value),
  }));

  const requestAssistantReply = async (
    chatId: string,
    history: ApiMessage[]
  ) => {
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      const data = (await response.json()) as { message: ApiMessage };
      addMessage(chatId, "assistant", data.message.content);
    } catch (error) {
      console.error("Failed to get AI response:", error);
    }
  };

  const onSend = (content: string) => {
    let chatId: string;
    let history: ApiMessage[];

    if (isNew) {
      chatId = createChat(content);
      router.replace({ pathname: "/chat/[id]", params: { id: chatId } });
      history = [{ role: "user", content }];
    } else {
      chatId = id;
      addMessage(id, "user", content);
      history = [
        ...messages.map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content },
      ];
    }

    void requestAssistantReply(chatId, history);
  };

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <MessageList messages={messages} />
      <MessageInput onSend={onSend} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
});
