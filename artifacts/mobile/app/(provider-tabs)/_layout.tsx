import { BlurView } from "expo-blur";
import { Tabs } from "expo-router";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Platform, StyleSheet, View, useColorScheme } from "react-native";

import { useColors } from "@/hooks/useColors";
import { ProviderProvider } from "@/context/ProviderContext";

export default function ProviderTabLayout() {
  const colors = useColors();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const isIOS = Platform.OS === "ios";
  const isWeb = Platform.OS === "web";

  return (
    <ProviderProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.plum,
          tabBarInactiveTintColor: colors.mutedForeground,
          headerShown: false,
          tabBarStyle: {
            position: "absolute",
            backgroundColor: isIOS ? "transparent" : colors.card,
            borderTopWidth: 0,
            elevation: 0,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.06,
            shadowRadius: 12,
            ...(isWeb ? { height: 84 } : {}),
          },
          tabBarBackground: () =>
            isIOS ? (
              <BlurView
                intensity={100}
                tint={isDark ? "dark" : "light"}
                style={StyleSheet.absoluteFill}
              />
            ) : isWeb ? (
              <View
                style={[
                  StyleSheet.absoluteFill,
                  { backgroundColor: colors.card },
                ]}
              />
            ) : null,
          tabBarLabelStyle: {
            fontFamily: "Tajawal_500Medium",
            fontSize: 10,
            marginTop: -2,
          },
        }}
      >
        <Tabs.Screen
          name="dashboard"
          options={{
            title: "لوحة التحكم",
            tabBarIcon: ({ color }) => <Feather name="grid" size={22} color={color} />,
          }}
        />
        <Tabs.Screen
          name="provider-bookings"
          options={{
            title: "الحجوزات",
            tabBarIcon: ({ color }) => <Feather name="calendar" size={22} color={color} />,
          }}
        />
        <Tabs.Screen
          name="specialists"
          options={{
            title: "المختصات",
            tabBarIcon: ({ color }) => <Feather name="users" size={22} color={color} />,
          }}
        />
        <Tabs.Screen
          name="provider-wallet"
          options={{
            title: "المحفظة",
            tabBarIcon: ({ color }) => <Feather name="credit-card" size={22} color={color} />,
          }}
        />
        <Tabs.Screen
          name="provider-settings"
          options={{
            title: "الإعدادات",
            tabBarIcon: ({ color }) => <Feather name="settings" size={22} color={color} />,
          }}
        />
      </Tabs>
    </ProviderProvider>
  );
}
