import { MessageInput } from "@/components/chat/MessageInput";
import { MessageList } from "@/components/chat/MessageList";
import { useChatStore } from "@/store/chatStore";
import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet } from "react-native";
import { useReanimatedKeyboardAnimation } from "react-native-keyboard-controller";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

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

  const onSend = (content: string) => {
    if (isNew) {
      const newId = createChat(content);
      router.replace(`/chat/${newId}`);
      return;
    }
    addMessage(id, "user", content);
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
