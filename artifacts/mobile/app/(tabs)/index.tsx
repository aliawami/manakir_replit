import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SalonCard } from "@/components/SalonCard";
import { SectionHeader } from "@/components/SectionHeader";
import { filterChips, salons, type FilterChip } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [selectedFilter, setSelectedFilter] = useState<FilterChip>("all");
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const filteredSalons = selectedFilter === "home"
    ? salons.filter((s) => s.homeVisit)
    : salons;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: isWeb ? 84 + 34 : 100 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.topBar, { paddingTop: topPadding + 12 }]}>
        <Pressable style={[styles.notifBtn, { backgroundColor: colors.card, borderRadius: colors.radius - 4 }]}>
          <Feather name="bell" size={20} color={colors.foreground} />
          <View style={[styles.notifDot, { backgroundColor: colors.primary }]} />
        </Pressable>
        <View style={styles.topBarCenter}>
          <Text style={[styles.logoText, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
            مناكير
          </Text>
        </View>
        <View style={[styles.locationPill, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <Text style={[styles.locationText, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
            القطيف
          </Text>
          <Feather name="map-pin" size={14} color={colors.primary} />
        </View>
      </View>

      <View style={styles.searchSection}>
        <Pressable
          onPress={() => router.push("/(tabs)/search")}
          style={[
            styles.searchBar,
            {
              backgroundColor: colors.card,
              borderRadius: 9999,
              borderColor: colors.border,
            },
          ]}
        >
          <Feather name="sliders" size={16} color={colors.primary} />
          <Text style={[styles.searchPlaceholder, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            ابحثي عن خدمة أو صالون...
          </Text>
          <Feather name="search" size={18} color={colors.mutedForeground} />
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsList}
      >
        {filterChips.map((chip) => (
          <Pressable
            key={chip.key}
            onPress={() => setSelectedFilter(chip.key)}
            style={[
              styles.chip,
              {
                backgroundColor: selectedFilter === chip.key ? colors.primary : colors.card,
                borderColor: selectedFilter === chip.key ? colors.primary : colors.border,
                borderRadius: 9999,
              },
            ]}
          >
            <Text
              style={[
                styles.chipText,
                {
                  color: selectedFilter === chip.key ? colors.primaryForeground : colors.foreground,
                  fontFamily: "Tajawal_500Medium",
                },
              ]}
            >
              {chip.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.promoSection}>
        <LinearGradient
          colors={[colors.primary, colors.plum]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.promoBanner, { borderRadius: colors.radius }]}
        >
          <View style={styles.promoContent}>
            <Text style={[styles.promoTag, { fontFamily: "Tajawal_500Medium" }]}>عرض خاص</Text>
            <Text style={[styles.promoTitle, { fontFamily: "Tajawal_700Bold" }]}>
              خصم ٢٠٪ على أول حجز
            </Text>
            <Text style={[styles.promoSubtitle, { fontFamily: "Tajawal_400Regular" }]}>
              استخدمي كود MANAKIR20
            </Text>
          </View>
          <View style={styles.promoDecor}>
            <View style={[styles.decorCircle, styles.decorCircle1]} />
            <View style={[styles.decorCircle, styles.decorCircle2]} />
            <View style={[styles.decorCircle, styles.decorCircle3]} />
            <View style={[styles.decorPetal, styles.petal1]} />
            <View style={[styles.decorPetal, styles.petal2]} />
          </View>
        </LinearGradient>
      </View>

      <View style={styles.salonSection}>
        <SectionHeader title="الأعلى تقييماً" onSeeAll={() => {}} />
        <View style={styles.salonsList}>
          {filteredSalons.map((salon) => (
            <SalonCard
              key={salon.id}
              salon={salon}
              onPress={() => router.push({ pathname: "/store-detail", params: { id: salon.id } })}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  topBarCenter: {
    flex: 1,
    alignItems: "center",
  },
  logoText: {
    fontSize: 24,
  },
  locationPill: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  locationText: {
    fontSize: 13,
  },
  notifBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  notifDot: {
    position: "absolute",
    top: 8,
    right: 10,
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  searchSection: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderWidth: 1,
    gap: 10,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 14,
    textAlign: "right",
  },
  chipsList: {
    paddingHorizontal: 20,
    paddingRight: 10,
    marginBottom: 20,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
  },
  promoSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  promoBanner: {
    padding: 24,
    overflow: "hidden",
    minHeight: 130,
    justifyContent: "center",
  },
  promoContent: {
    zIndex: 1,
    alignItems: "flex-end",
  },
  promoTag: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 12,
    marginBottom: 4,
  },
  promoTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    marginBottom: 4,
  },
  promoSubtitle: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 13,
  },
  promoDecor: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    right: 0,
  },
  decorCircle: {
    position: "absolute",
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  decorCircle1: {
    width: 140,
    height: 140,
    left: -30,
    top: -20,
  },
  decorCircle2: {
    width: 80,
    height: 80,
    left: 50,
    bottom: -10,
  },
  decorCircle3: {
    width: 50,
    height: 50,
    right: -15,
    top: 30,
  },
  decorPetal: {
    position: "absolute",
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.05)",
    transform: [{ rotate: "45deg" }],
  },
  petal1: {
    width: 30,
    height: 60,
    left: 30,
    bottom: 20,
  },
  petal2: {
    width: 20,
    height: 45,
    right: 40,
    top: 10,
  },
  salonSection: {
    marginBottom: 24,
  },
  salonsList: {
    paddingHorizontal: 20,
  },
});
