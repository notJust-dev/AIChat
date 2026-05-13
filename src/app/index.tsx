import {
  useAuth,
  useClerk,
  useUser,
  useUserProfileModal,
} from "@clerk/expo";
import { AuthView, UserButton } from "@clerk/expo/native";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Index() {
  const { isSignedIn, isLoaded } = useAuth();
  const { user } = useUser();
  const { signOut } = useClerk();
  const { presentUserProfile } = useUserProfileModal();

  if (!isLoaded) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!isSignedIn) {
    return <AuthView mode="signInOrUp" />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome</Text>
        <View style={styles.userButton}>
          <UserButton />
        </View>
      </View>

      <View style={styles.profileCard}>
        {user?.imageUrl ? (
          <Image source={{ uri: user.imageUrl }} style={styles.avatar} />
        ) : null}
        <Text style={styles.email}>
          {user?.primaryEmailAddress?.emailAddress ?? user?.id}
        </Text>
      </View>

      <Pressable style={styles.button} onPress={presentUserProfile}>
        <Text style={styles.buttonText}>Manage profile</Text>
      </Pressable>
      <Pressable
        style={[styles.button, styles.buttonSecondary]}
        onPress={() => signOut()}
      >
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, alignItems: "center", justifyContent: "center" },
  container: { flex: 1, padding: 20, paddingTop: 80, gap: 16 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: { fontSize: 28, fontWeight: "bold" },
  userButton: { width: 44, height: 44, borderRadius: 22, overflow: "hidden" },
  profileCard: {
    alignItems: "center",
    gap: 12,
    paddingVertical: 24,
  },
  avatar: { width: 96, height: 96, borderRadius: 48 },
  email: { fontSize: 16 },
  button: {
    backgroundColor: "#0a7ea4",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonSecondary: { backgroundColor: "#666" },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});
