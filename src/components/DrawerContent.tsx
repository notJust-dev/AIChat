import { useChatStore } from "@/store/chatStore";
import { useUser, useUserProfileModal } from "@clerk/expo";
import { Href, router, useGlobalSearchParams } from "expo-router";
import { useMemo } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type DrawerContentProps = {
  navigation: { closeDrawer: () => void };
};

export function DrawerContent({ navigation }: DrawerContentProps) {
  const { user } = useUser();
  const { presentUserProfile } = useUserProfileModal();
  const { id: activeId } = useGlobalSearchParams<{ id?: string }>();

  const chatsById = useChatStore((s) => s.chats);
  const chats = useMemo(
    () => Object.values(chatsById).sort((a, b) => b.createdAt - a.createdAt),
    [chatsById]
  );

  const goToChat = (href: Href) => {
    navigation.closeDrawer();
    router.push(href);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "bottom"]}>
      <View style={styles.header}>
        <Text style={styles.title}>ChatAI</Text>
        <Pressable onPress={presentUserProfile} hitSlop={8}>
          {user?.imageUrl ? (
            <Image source={{ uri: user.imageUrl }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarPlaceholder]} />
          )}
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        <Pressable
          style={[styles.item, activeId === "new" && styles.itemActive]}
          onPress={() => goToChat("/chat/new")}
        >
          <Text style={styles.itemLabel}>New chat</Text>
        </Pressable>

        {chats.length > 0 && <View style={styles.divider} />}

        {chats.map((chat) => (
          <Pressable
            key={chat.id}
            style={[styles.item, activeId === chat.id && styles.itemActive]}
            onPress={() => goToChat({ pathname: "/chat/[id]", params: { id: chat.id } })}
          >
            <Text style={styles.itemLabel} numberOfLines={1}>
              {chat.name || "Untitled chat"}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e0e0e0",
  },
  title: { fontSize: 20, fontWeight: "bold" },
  avatar: { width: 36, height: 36, borderRadius: 18 },
  avatarPlaceholder: { backgroundColor: "#ccc" },
  list: { paddingVertical: 8 },
  item: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 8,
  },
  itemActive: { backgroundColor: "#eef4f7" },
  itemLabel: { fontSize: 16 },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#e0e0e0",
    marginVertical: 8,
    marginHorizontal: 16,
  },
});
