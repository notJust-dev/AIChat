import { DrawerContent } from "@/components/DrawerContent";
import { Drawer } from "expo-router/drawer";

export default function ChatDrawerLayout() {
  return (
    <Drawer
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{ headerTitle: "ChatAI" }}
    >
      <Drawer.Screen name="[id]" options={{ drawerLabel: "Chat" }} />
    </Drawer>
  );
}
