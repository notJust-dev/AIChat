import { FlatList, StyleSheet } from "react-native";
import { Message, MessageListItem } from "./MessageListItem";

const DUMMY_MESSAGES: Message[] = [
  { id: "1", role: "user", content: "Hi! Can you help me plan a weekend trip?" },
  {
    id: "2",
    role: "assistant",
    content:
      "Of course — happy to help. Where are you thinking of going, and what kind of vibe are you after: relaxing, adventurous, or something cultural?",
  },
  { id: "3", role: "user", content: "Somewhere coastal, kind of relaxing." },
  {
    id: "4",
    role: "assistant",
    content:
      "Great choice. A few directions: a beach town with good cafés, a quieter island getaway, or a coastal hike with scenic views. Want me to suggest specific places?",
  },
  { id: "5", role: "user", content: "Yes, specific places please." },
];

export function MessageList() {
  return (
    <FlatList
      data={DUMMY_MESSAGES}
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
