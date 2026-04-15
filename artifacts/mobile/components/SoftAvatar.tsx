import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

interface Props {
  initial: string;
  size?: number;
}

export function SoftAvatar({ initial, size = 48 }: Props) {
  const colors = useColors();
  const ringSize = size + 12;
  const innerRadius = size / 2;
  const ringRadius = ringSize / 2;

  return (
    <View style={[styles.ring, { width: ringSize, height: ringSize, borderRadius: ringRadius, borderColor: colors.blush }]}>
      <View style={[styles.circle, { width: size, height: size, borderRadius: innerRadius, backgroundColor: colors.roseGoldLight }]}>
        <Text style={[styles.initial, { color: colors.primaryForeground, fontFamily: "Tajawal_700Bold", fontSize: size * 0.42 }]}>
          {initial}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  circle: {
    alignItems: "center",
    justifyContent: "center",
  },
  initial: {},
});
