import { StyleSheet, Text, View } from "react-native";

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export function MessageListItem({ message }: { message: Message }) {
  if (message.role === "assistant") {
    return (
      <View style={styles.assistantRow}>
        <Text style={styles.assistantText}>{message.content}</Text>
      </View>
    );
  }

  return (
    <View style={styles.userRow}>
      <View style={styles.userBubble}>
        <Text style={styles.userText}>{message.content}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  assistantRow: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  assistantText: {
    fontSize: 16,
    color: "#111",
    lineHeight: 22,
  },
  userRow: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  userBubble: {
    maxWidth: "85%",
    backgroundColor: "#0a7ea4",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
  },
  userText: {
    fontSize: 16,
    color: "#fff",
    lineHeight: 22,
  },
});
