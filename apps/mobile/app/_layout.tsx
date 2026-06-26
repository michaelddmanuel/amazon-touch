import React from "react";
import { Stack, usePathname } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StoreProvider } from "@/store";
import { BottomNav, NAV_ROUTES } from "@/components/BottomNav";
import { Toast } from "@/components/Toast";
import { theme } from "@/theme";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <StatusBar style="light" />
        <RootNavigator />
        <Toast />
      </StoreProvider>
    </SafeAreaProvider>
  );
}

function RootNavigator() {
  const pathname = usePathname();
  const showNav = NAV_ROUTES.includes(pathname);
  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.color.background },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="zone/[id]" options={{ presentation: "modal", animation: "slide_from_bottom" }} />
        <Stack.Screen name="order/[id]" />
      </Stack>
      {showNav ? <BottomNav /> : null}
    </>
  );
}
