import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Artist } from "@/constants/data";

interface Props {
  artist: Artist;
  onPress: () => void;
}

export function ArtistCard({ artist, onPress }: Props) {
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
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      <View style={[styles.avatar, { backgroundColor: colors.roseGoldLight, borderRadius: 28 }]}>
        <Text style={[styles.avatarText, { color: colors.primaryForeground, fontFamily: "Tajawal_700Bold" }]}>
          {artist.nameAr.charAt(0)}
        </Text>
      </View>
      <Text style={[styles.name, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]} numberOfLines={1}>
        {artist.nameAr}
      </Text>
      <Text style={[styles.specialty, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
        {artist.specialtyAr}
      </Text>
      <View style={styles.ratingRow}>
        <Feather name="star" size={12} color={colors.roseGold} />
        <Text style={[styles.ratingText, { color: colors.mutedForeground }]}>
          {artist.rating}
        </Text>
        {artist.verified && (
          <View style={[styles.verifiedBadge, { backgroundColor: colors.primary }]}>
            <Feather name="check" size={8} color={colors.primaryForeground} />
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 130,
    alignItems: "center",
    padding: 16,
    marginLeft: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  avatarText: {
    fontSize: 22,
  },
  name: {
    fontSize: 13,
    textAlign: "center",
    marginBottom: 2,
  },
  specialty: {
    fontSize: 11,
    textAlign: "center",
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 11,
  },
  verifiedBadge: {
    width: 14,
    height: 14,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
});
