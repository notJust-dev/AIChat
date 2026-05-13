import { Message } from "@/store/chatStore";
import { useRef } from "react";
import { FlatList, StyleSheet } from "react-native";
import { MessageListItem } from "./MessageListItem";

export function MessageList({ messages }: { messages: Message[] }) {
  const listRef = useRef<FlatList<Message>>(null);

  const scrollToEnd = () => {
    listRef.current?.scrollToEnd({ animated: true });
  };

  return (
    <FlatList
      ref={listRef}
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <MessageListItem message={item} />}
      contentContainerStyle={styles.list}
      keyboardDismissMode="interactive"
      keyboardShouldPersistTaps="handled"
      onContentSizeChange={scrollToEnd}
      onLayout={scrollToEnd}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingVertical: 12,
  },
});
