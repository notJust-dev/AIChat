import { Message } from "@/store/chatStore";
import { FlatList, StyleSheet } from "react-native";
import { MessageListItem } from "./MessageListItem";

export function MessageList({ messages }: { messages: Message[] }) {
  return (
    <FlatList
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <MessageListItem message={item} />}
      contentContainerStyle={styles.list}
      keyboardDismissMode="interactive"
      keyboardShouldPersistTaps="handled"
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingVertical: 12,
  },
});
