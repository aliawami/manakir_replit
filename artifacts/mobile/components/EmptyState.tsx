import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

interface Props {
  icon: string;
  title: string;
  subtitle?: string;
}

export function EmptyState({ icon, title, subtitle }: Props) {
  const colors = useColors();

  return (
    <View style={styles.container}>
      <View style={[styles.outerRing, { borderColor: colors.petalPink }]}>
        <View style={[styles.middleRing, { backgroundColor: colors.roseMist }]}>
          <View style={[styles.iconCircle, { backgroundColor: colors.blush }]}>
            <Feather name={icon as any} size={28} color={colors.primary} />
          </View>
        </View>
      </View>

      <View style={styles.decorDots}>
        <View style={[styles.dot, styles.dotTL, { backgroundColor: colors.petalPink }]} />
        <View style={[styles.dot, styles.dotTR, { backgroundColor: colors.roseGoldLight + "40" }]} />
        <View style={[styles.dot, styles.dotBL, { backgroundColor: colors.blush + "60" }]} />
        <View style={[styles.dot, styles.dotBR, { backgroundColor: colors.petalPink + "50" }]} />
        <View style={[styles.petal, styles.petalL, { backgroundColor: colors.roseMist + "50" }]} />
        <View style={[styles.petal, styles.petalR, { backgroundColor: colors.petalPink + "40" }]} />
      </View>

      <Text style={[styles.title, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
        {title}
      </Text>
      {subtitle && (
        <Text style={[styles.subtitle, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
          {subtitle}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", justifyContent: "center", paddingTop: 60, gap: 12 },

  outerRing: {
    width: 130, height: 130, borderRadius: 65, borderWidth: 1.5, borderStyle: "dashed",
    alignItems: "center", justifyContent: "center", marginBottom: 8,
  },
  middleRing: {
    width: 105, height: 105, borderRadius: 52.5,
    alignItems: "center", justifyContent: "center",
  },
  iconCircle: {
    width: 72, height: 72, borderRadius: 36,
    alignItems: "center", justifyContent: "center",
  },

  decorDots: {
    position: "absolute", top: 30, width: 160, height: 160,
  },
  dot: { position: "absolute", borderRadius: 50 },
  dotTL: { width: 8, height: 8, top: 10, left: 10 },
  dotTR: { width: 6, height: 6, top: 5, right: 20 },
  dotBL: { width: 10, height: 10, bottom: 15, left: 5 },
  dotBR: { width: 7, height: 7, bottom: 10, right: 8 },
  petal: { position: "absolute", borderRadius: 50 },
  petalL: { width: 14, height: 14, top: 60, left: -5 },
  petalR: { width: 12, height: 12, top: 40, right: -3 },

  title: { fontSize: 17 },
  subtitle: { fontSize: 13 },
});
