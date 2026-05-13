import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    // <Stack screenOptions={{ headerTitle: "macrozone", headerShown: true }} />
    // <Stack
    //   screenOptions={{
    //     headerStyle: { backgroundColor: colors.header },
    //     headerTintColor: "#ffff",
    //   }}
    // >
    //   <Stack.Screen
    //     name="index"
    //     options={{ headerShown: false, title: "Home" }}
    //   />
    //   <Stack.Screen name="meal" options={{ title: "Meals" }} />
    //   <Stack.Screen name="add-meal" options={{ title: "Add Meal" }} />
    // </Stack>

    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
