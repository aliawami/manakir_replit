import {
  Tajawal_400Regular,
  Tajawal_500Medium,
  Tajawal_700Bold,
  useFonts,
} from "@expo-google-fonts/tajawal";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { I18nManager } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ErrorBoundary } from "@/components/ErrorBoundary";
import { BookingsProvider } from "@/context/BookingsContext";

if (!I18nManager.isRTL) {
  I18nManager.allowRTL(true);
  I18nManager.forceRTL(true);
}

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="store-detail" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="slot-builder" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="time-selection" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="review-confirm" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="booking-confirmed" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="order-detail" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="rating" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="booking-chat" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="complaint" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="(provider-tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="provider-booking-detail" options={{ headerShown: false, presentation: "card" }} />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Tajawal_400Regular,
    Tajawal_500Medium,
    Tajawal_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <BookingsProvider>
            <GestureHandlerRootView>
              <KeyboardProvider>
                <RootLayoutNav />
              </KeyboardProvider>
            </GestureHandlerRootView>
          </BookingsProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
