import { CollectionProvider } from "@/context/CollectionContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <CollectionProvider>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false, title: "Go back" }}
        />
        <Stack.Screen name="cards/[id]" options={{ title: "Card details" }} />
      </Stack>
    </CollectionProvider>
  );
}
