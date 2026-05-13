import { Message } from "@/store/chatStore";
import { StyleSheet, View } from "react-native";
import { EnrichedMarkdownText, MarkdownStyle } from "react-native-enriched-markdown";

const assistantMarkdownStyle: MarkdownStyle = {
  paragraph: { fontSize: 16, lineHeight: 22, color: "#111" },
  h1: { fontSize: 22, fontWeight: "700", color: "#111" },
  h2: { fontSize: 20, fontWeight: "700", color: "#111" },
  h3: { fontSize: 18, fontWeight: "700", color: "#111" },
  strong: { color: "#111", fontWeight: "bold" },
  em: { color: "#111" },
  link: { color: "#0a7ea4", underline: true },
  code: {
    fontFamily: "Menlo",
    fontSize: 14,
    color: "#111",
    backgroundColor: "#f2f2f2",
  },
  codeBlock: {
    backgroundColor: "#f2f2f2",
    borderRadius: 8,
    padding: 12,
    color: "#111",
  },
  list: { color: "#111", bulletColor: "#111" },
  blockquote: { borderColor: "#ccc", color: "#444" },
};

const userMarkdownStyle: MarkdownStyle = {
  paragraph: { fontSize: 16, lineHeight: 22, color: "#fff" },
  h1: { fontSize: 22, fontWeight: "700", color: "#fff" },
  h2: { fontSize: 20, fontWeight: "700", color: "#fff" },
  h3: { fontSize: 18, fontWeight: "700", color: "#fff" },
  strong: { color: "#fff", fontWeight: "bold" },
  em: { color: "#fff" },
  link: { color: "#fff", underline: true },
  code: {
    fontFamily: "Menlo",
    fontSize: 14,
    color: "#fff",
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  codeBlock: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 8,
    padding: 12,
    color: "#fff",
  },
  list: { color: "#fff", bulletColor: "#fff" },
  blockquote: { borderColor: "rgba(255,255,255,0.4)", color: "#fff" },
};

export function MessageListItem({ message }: { message: Message }) {
  if (message.role === "assistant") {
    return (
      <View style={styles.assistantRow}>
        <EnrichedMarkdownText
          markdown={message.content}
          markdownStyle={assistantMarkdownStyle}
        />
      </View>
    );
  }

  return (
    <View style={styles.userRow}>
      <View style={styles.userBubble}>
        <EnrichedMarkdownText
          markdown={message.content}
          markdownStyle={userMarkdownStyle}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  assistantRow: {
    paddingHorizontal: 16,
    paddingVertical: 10,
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
});
