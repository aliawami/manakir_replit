import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as Haptics from "expo-haptics";
import React from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Service } from "@/constants/data";
import { artists } from "@/constants/data";

interface Props {
  service: Service;
  onPress: () => void;
  compact?: boolean;
}

export function ServiceCard({ service, onPress, compact }: Props) {
  const colors = useColors();
  const artist = artists.find((a) => a.id === service.artistId);

  const handlePress = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  if (compact) {
    return (
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          styles.compactCard,
          {
            backgroundColor: colors.card,
            borderRadius: colors.radius,
            opacity: pressed ? 0.9 : 1,
          },
        ]}
      >
        <View style={styles.compactContent}>
          <Text
            style={[styles.compactName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}
            numberOfLines={1}
          >
            {service.nameAr}
          </Text>
          <Text style={[styles.compactArtist, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            {artist?.nameAr}
          </Text>
          <View style={styles.compactBottom}>
            <View style={styles.ratingRow}>
              <Feather name="star" size={12} color={colors.roseGold} />
              <Text style={[styles.ratingText, { color: colors.mutedForeground }]}>{service.rating}</Text>
            </View>
            <Text style={[styles.priceText, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
              {service.price} ر.س
            </Text>
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderRadius: colors.radius,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      <View style={[styles.imagePlaceholder, { backgroundColor: colors.secondary, borderRadius: colors.radius - 4 }]}>
        <Feather name="image" size={24} color={colors.mutedForeground} />
      </View>
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={[styles.serviceName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]} numberOfLines={1}>
            {service.nameAr}
          </Text>
          <View style={styles.ratingRow}>
            <Feather name="star" size={12} color={colors.roseGold} />
            <Text style={[styles.ratingText, { color: colors.mutedForeground }]}>
              {service.rating} ({service.reviewCount})
            </Text>
          </View>
        </View>
        <Text style={[styles.artistName, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
          {artist?.nameAr} - {artist?.salonNameAr}
        </Text>
        <View style={styles.bottomRow}>
          <View style={[styles.durationBadge, { backgroundColor: colors.secondary, borderRadius: colors.radius - 8 }]}>
            <Feather name="clock" size={11} color={colors.mutedForeground} />
            <Text style={[styles.durationText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              {service.durationAr}
            </Text>
          </View>
          <Text style={[styles.price, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
            {service.price} ر.س
          </Text>
        </View>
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
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  imagePlaceholder: {
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    marginRight: 12,
    justifyContent: "space-between",
  },
  topRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },
  serviceName: {
    fontSize: 15,
    flex: 1,
    textAlign: "right",
  },
  ratingRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 3,
  },
  ratingText: {
    fontSize: 12,
  },
  artistName: {
    fontSize: 12,
    textAlign: "right",
    marginTop: 2,
  },
  bottomRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
  },
  durationBadge: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 3,
    gap: 4,
  },
  durationText: {
    fontSize: 11,
  },
  price: {
    fontSize: 15,
  },
  compactCard: {
    width: 160,
    padding: 12,
    marginLeft: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  compactContent: {
    gap: 4,
  },
  compactName: {
    fontSize: 14,
    textAlign: "right",
  },
  compactArtist: {
    fontSize: 11,
    textAlign: "right",
  },
  compactBottom: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
  },
  priceText: {
    fontSize: 14,
  },
});
