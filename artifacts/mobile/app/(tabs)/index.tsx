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

import { ArtistCard } from "@/components/ArtistCard";
import { CategoryPill } from "@/components/CategoryPill";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { artists, categories, services } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const isWeb = Platform.OS === "web";

  const filteredServices = selectedCategory
    ? services.filter((s) => s.categoryId === selectedCategory)
    : services;

  const topPadding = isWeb ? 67 : insets.top;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: isWeb ? 84 + 34 : 100 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.headerSection, { paddingTop: topPadding + 16 }]}>
        <LinearGradient
          colors={[colors.primary, colors.plum]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.heroBanner, { borderRadius: colors.radius }]}
        >
          <View style={styles.heroContent}>
            <Text style={[styles.heroGreeting, { fontFamily: "Tajawal_400Regular" }]}>
              مرحبا بك في
            </Text>
            <Text style={[styles.heroTitle, { fontFamily: "Tajawal_700Bold" }]}>
              مناكير
            </Text>
            <Text style={[styles.heroSubtitle, { fontFamily: "Tajawal_400Regular" }]}>
              اكتشفي اجمل خدمات التجميل
            </Text>
          </View>
          <View style={styles.heroDecor}>
            <View style={[styles.decorCircle, styles.decorCircle1]} />
            <View style={[styles.decorCircle, styles.decorCircle2]} />
          </View>
        </LinearGradient>

        <View
          style={[
            styles.searchBar,
            {
              backgroundColor: colors.card,
              borderRadius: colors.radius,
              borderColor: colors.border,
            },
          ]}
        >
          <Feather name="search" size={18} color={colors.mutedForeground} />
          <TextInput
            placeholder="ابحثي عن خدمة او فنانة..."
            placeholderTextColor={colors.mutedForeground}
            style={[styles.searchInput, { color: colors.foreground, fontFamily: "Tajawal_400Regular" }]}
            editable={false}
            onPressIn={() => router.push("/(tabs)/search")}
          />
        </View>
      </View>

      <View style={styles.categoriesSection}>
        <SectionHeader title="الخدمات" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        >
          <CategoryPill
            category={{ id: "all", name: "All", nameAr: "الكل", icon: "grid" }}
            isSelected={selectedCategory === null}
            onPress={() => setSelectedCategory(null)}
          />
          {categories.map((cat) => (
            <CategoryPill
              key={cat.id}
              category={cat}
              isSelected={selectedCategory === cat.id}
              onPress={() => setSelectedCategory(cat.id)}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <SectionHeader title="الفنانات المميزات" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.artistsList}
        >
          {artists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} onPress={() => {}} />
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <SectionHeader title="الخدمات الشائعة" />
        <View style={styles.servicesList}>
          {filteredServices.slice(0, 4).map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onPress={() => router.push({ pathname: "/service-detail", params: { id: service.id } })}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader title="اكتشفي المزيد" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.discoverList}
        >
          {filteredServices.slice(4).map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              compact
              onPress={() => router.push({ pathname: "/service-detail", params: { id: service.id } })}
            />
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerSection: {
    paddingHorizontal: 20,
    gap: 16,
    marginBottom: 24,
  },
  heroBanner: {
    padding: 24,
    overflow: "hidden",
    minHeight: 160,
    justifyContent: "center",
  },
  heroContent: {
    zIndex: 1,
    alignItems: "flex-end",
  },
  heroGreeting: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 36,
    marginVertical: 4,
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 14,
  },
  heroDecor: {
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
    width: 160,
    height: 160,
    left: -40,
    top: -30,
  },
  decorCircle2: {
    width: 100,
    height: 100,
    left: 60,
    bottom: -20,
  },
  searchBar: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    textAlign: "right",
  },
  categoriesSection: {
    marginBottom: 24,
  },
  categoriesList: {
    paddingHorizontal: 20,
    paddingRight: 10,
  },
  section: {
    marginBottom: 24,
  },
  artistsList: {
    paddingHorizontal: 20,
    paddingRight: 8,
  },
  servicesList: {
    paddingHorizontal: 20,
  },
  discoverList: {
    paddingHorizontal: 20,
    paddingRight: 8,
  },
});
