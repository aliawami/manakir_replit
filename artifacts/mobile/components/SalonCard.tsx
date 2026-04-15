import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Salon } from "@/constants/data";

interface Props {
  salon: Salon;
  onPress: () => void;
}

export function SalonCard({ salon, onPress }: Props) {
  const colors = useColors();

  const handlePress = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderRadius: colors.radius,
          opacity: pressed ? 0.95 : 1,
        },
      ]}
    >
      <View style={[styles.imagePlaceholder, { backgroundColor: colors.roseMist, borderRadius: colors.radius }]}>
        <View style={[styles.avatarRing, { borderColor: colors.blush }]}>
          <View style={[styles.initialCircle, { backgroundColor: colors.roseGoldLight }]}>
            <Text style={[styles.initialText, { color: colors.primaryForeground, fontFamily: "Tajawal_700Bold" }]}>
              {salon.nameAr.charAt(0)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <Text
          style={[styles.salonName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}
          numberOfLines={1}
        >
          {salon.nameAr}
        </Text>

        <View style={styles.ratingRow}>
          <Feather name="star" size={13} color={colors.roseGold} />
          <Text style={[styles.ratingText, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
            {salon.rating}
          </Text>
          <Text style={[styles.reviewCount, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            ({salon.reviewCount})
          </Text>
          <Text style={[styles.dot, { color: colors.mutedForeground }]}>·</Text>
          <Feather name="map-pin" size={12} color={colors.mutedForeground} />
          <Text style={[styles.distanceText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            {salon.distanceAr}
          </Text>
        </View>

        {salon.homeVisit && (
          <View style={[styles.homeVisitBadge, { backgroundColor: colors.primary + "15", borderRadius: colors.radius - 8 }]}>
            <Feather name="home" size={11} color={colors.primary} />
            <Text style={[styles.homeVisitText, { color: colors.primary, fontFamily: "Tajawal_500Medium" }]}>
              خدمة منزلية متاحة
            </Text>
          </View>
        )}

        <Text style={[styles.priceText, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
          من {salon.startingPrice} ر.س
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row-reverse",
    padding: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  imagePlaceholder: {
    width: 90,
    height: 90,
    alignItems: "center",
    justifyContent: "center",
  },
  initialCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  initialText: {
    fontSize: 20,
  },
  content: {
    flex: 1,
    marginRight: 12,
    justifyContent: "center",
    gap: 4,
  },
  salonName: {
    fontSize: 16,
    textAlign: "right",
  },
  ratingRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 13,
  },
  reviewCount: {
    fontSize: 12,
  },
  dot: {
    fontSize: 12,
    marginHorizontal: 2,
  },
  distanceText: {
    fontSize: 12,
  },
  avatarRing: {
    width: 56, height: 56, borderRadius: 28, borderWidth: 2,
    alignItems: "center", justifyContent: "center",
  },
  homeVisitBadge: {
    flexDirection: "row-reverse",
    alignItems: "center",
    alignSelf: "flex-end",
    paddingHorizontal: 8,
    paddingVertical: 3,
    gap: 4,
    borderRadius: 9999,
  },
  homeVisitText: {
    fontSize: 11,
  },
  priceText: {
    fontSize: 14,
    textAlign: "right",
  },
});
