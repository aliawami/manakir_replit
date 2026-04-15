import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Platform, Pressable, StyleSheet, Text } from "react-native";
import * as Haptics from "expo-haptics";

import { useColors } from "@/hooks/useColors";

interface Props {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export function GradientButton({ label, onPress, disabled, icon }: Props) {
  const colors = useColors();

  return (
    <Pressable
      onPress={() => {
        if (disabled) return;
        if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={({ pressed }) => [{ opacity: disabled ? 0.5 : pressed ? 0.9 : 1 }]}
    >
      <LinearGradient
        colors={disabled ? [colors.mutedForeground, colors.mutedForeground] : [colors.primary, colors.roseGoldDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        {icon}
        <Text style={[styles.label, { fontFamily: "Tajawal_700Bold" }]}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 9999,
    gap: 8,
  },
  label: {
    color: "#FFF",
    fontSize: 16,
  },
});
