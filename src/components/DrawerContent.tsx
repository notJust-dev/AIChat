import { useUser, useUserProfileModal } from "@clerk/expo";
import { router } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type DrawerContentProps = {
  navigation: { closeDrawer: () => void };
};

export function DrawerContent({ navigation }: DrawerContentProps) {
  const { user } = useUser();
  const { presentUserProfile } = useUserProfileModal();

  const onNewChat = () => {
    navigation.closeDrawer();
    router.push("/chat/new");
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
        <Pressable style={styles.item} onPress={onNewChat}>
          <Text style={styles.itemLabel}>New chat</Text>
        </Pressable>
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
  },
  itemLabel: { fontSize: 16 },
});
