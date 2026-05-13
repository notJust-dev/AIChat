import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

type Props = {
  onSend: (content: string) => void;
};

export function MessageInput({ onSend }: Props) {
  const [text, setText] = useState("");
  const canSend = text.trim().length > 0;

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="Message ChatAI"
        placeholderTextColor="#888"
        multiline
      />
      <Pressable
        style={[styles.button, !canSend && styles.buttonDisabled]}
        onPress={handleSend}
        disabled={!canSend}
        hitSlop={8}
      >
        <SymbolView
          name={{ ios: "arrow.up.circle.fill", android: "arrow_circle_up", web: "arrow_circle_up" }}
          size={32}
          tintColor={canSend ? "#0a7ea4" : "#bbb"}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e0e0e0",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 140,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: "#f2f2f2",
    fontSize: 16,
    color: "#111",
  },
  button: {
    paddingBottom: 4,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});
