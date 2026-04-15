import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useBookings } from "@/context/BookingsContext";
import { salons, salonServices } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function StoreDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { cart, addToCart } = useBookings();
  const [isFavorite, setIsFavorite] = useState(false);
  const [mode, setMode] = useState<"salon" | "home">("salon");
  const [selectedSpecialist, setSelectedSpecialist] = useState<string | null>(null);
  const [homeAddress, setHomeAddress] = useState("");
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const salon = salons.find((s) => s.id === id);
  const services = salonServices.filter((s) => s.salonId === id);

  const filteredServices = useMemo(() => {
    if (!selectedSpecialist) return services;
    return services.filter((s) => s.specialistIds.includes(selectedSpecialist));
  }, [services, selectedSpecialist]);

  const groupedServices = useMemo(() => {
    const groups: Record<string, typeof filteredServices> = {};
    for (const s of filteredServices) {
      if (!groups[s.categoryId]) groups[s.categoryId] = [];
      groups[s.categoryId].push(s);
    }
    return groups;
  }, [filteredServices]);

  const cartForSalon = cart.salonId === id ? cart.slots : [];
  const cartTotal = cartForSalon.reduce((sum, s) => sum + s.service.price, 0);

  if (!salon) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPadding }]}>
        <Text style={{ color: colors.foreground, textAlign: "center", marginTop: 100, fontFamily: "Tajawal_500Medium" }}>
          الصالون غير موجود
        </Text>
      </View>
    );
  }

  const handleAdd = (service: typeof services[0]) => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    addToCart(salon.id, service);
  };

  const isInCart = (serviceId: string) => cartForSalon.some((s) => s.service.id === serviceId);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: cartForSalon.length > 0 ? 100 : 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.heroSection, { backgroundColor: colors.secondary, paddingTop: topPadding }]}>
          <View style={[styles.heroPlaceholder, { backgroundColor: colors.roseGoldLight + "40" }]}>
            <View style={[styles.heroInitial, { backgroundColor: colors.roseGoldLight }]}>
              <Text style={[styles.heroInitialText, { color: colors.primaryForeground, fontFamily: "Tajawal_700Bold" }]}>
                {salon.nameAr.charAt(0)}
              </Text>
            </View>
          </View>

          <View style={styles.heroOverlay}>
            <Pressable
              onPress={() => {
                setIsFavorite(!isFavorite);
                if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }}
              style={[styles.heroBtn, { backgroundColor: colors.card }]}
            >
              <Feather name="heart" size={20} color={isFavorite ? colors.primary : colors.mutedForeground} />
            </Pressable>
            <Pressable onPress={() => router.back()} style={[styles.heroBtn, { backgroundColor: colors.card }]}>
              <Feather name="arrow-right" size={20} color={colors.foreground} />
            </Pressable>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={[styles.salonName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            {salon.nameAr}
          </Text>
          <View style={styles.infoRow}>
            <Feather name="star" size={14} color={colors.roseGold} />
            <Text style={[styles.infoText, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {salon.rating}
            </Text>
            <Text style={[styles.infoSubText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              ({salon.reviewCount} تقييم)
            </Text>
            <Text style={[styles.dot, { color: colors.mutedForeground }]}>·</Text>
            <Feather name="map-pin" size={13} color={colors.mutedForeground} />
            <Text style={[styles.infoSubText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              {salon.distanceAr}
            </Text>
          </View>
          <Text style={[styles.addressText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            {salon.addressAr}
          </Text>
        </View>

        {salon.homeVisit && (
          <View style={styles.toggleSection}>
            <View style={[styles.toggleContainer, { backgroundColor: colors.secondary, borderRadius: colors.radius }]}>
              <Pressable
                onPress={() => setMode("home")}
                style={[
                  styles.toggleBtn,
                  {
                    backgroundColor: mode === "home" ? colors.card : "transparent",
                    borderRadius: colors.radius - 4,
                  },
                ]}
              >
                <Feather name="home" size={14} color={mode === "home" ? colors.primary : colors.mutedForeground} />
                <Text
                  style={[
                    styles.toggleText,
                    {
                      color: mode === "home" ? colors.primary : colors.mutedForeground,
                      fontFamily: mode === "home" ? "Tajawal_700Bold" : "Tajawal_500Medium",
                    },
                  ]}
                >
                  خدمة منزلية
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setMode("salon")}
                style={[
                  styles.toggleBtn,
                  {
                    backgroundColor: mode === "salon" ? colors.card : "transparent",
                    borderRadius: colors.radius - 4,
                  },
                ]}
              >
                <Feather name="scissors" size={14} color={mode === "salon" ? colors.primary : colors.mutedForeground} />
                <Text
                  style={[
                    styles.toggleText,
                    {
                      color: mode === "salon" ? colors.primary : colors.mutedForeground,
                      fontFamily: mode === "salon" ? "Tajawal_700Bold" : "Tajawal_500Medium",
                    },
                  ]}
                >
                  في الصالون
                </Text>
              </Pressable>
            </View>

            {mode === "home" && (
              <View
                style={[
                  styles.addressInput,
                  {
                    backgroundColor: colors.card,
                    borderRadius: colors.radius,
                    borderColor: colors.border,
                  },
                ]}
              >
                <TextInput
                  value={homeAddress}
                  onChangeText={setHomeAddress}
                  placeholder="أدخلي عنوانك"
                  placeholderTextColor={colors.mutedForeground}
                  style={[styles.addressField, { color: colors.foreground, fontFamily: "Tajawal_400Regular" }]}
                />
                <Feather name="map-pin" size={16} color={colors.primary} />
              </View>
            )}
          </View>
        )}

        <View style={styles.specialistsSection}>
          <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            المختصات
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.specialistsList}>
            <Pressable
              onPress={() => setSelectedSpecialist(null)}
              style={[
                styles.specialistItem,
                {
                  borderColor: !selectedSpecialist ? colors.primary : "transparent",
                },
              ]}
            >
              <View style={[styles.specialistAvatar, { backgroundColor: colors.secondary }]}>
                <Feather name="users" size={18} color={colors.mutedForeground} />
              </View>
              <Text style={[styles.specialistName, { color: !selectedSpecialist ? colors.primary : colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
                الكل
              </Text>
            </Pressable>
            {salon.specialists.map((sp) => (
              <Pressable
                key={sp.id}
                onPress={() => {
                  setSelectedSpecialist(selectedSpecialist === sp.id ? null : sp.id);
                  if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }}
                style={[
                  styles.specialistItem,
                  {
                    borderColor: selectedSpecialist === sp.id ? colors.primary : "transparent",
                  },
                ]}
              >
                <View style={[styles.specialistAvatar, { backgroundColor: selectedSpecialist === sp.id ? colors.primary : colors.roseGoldLight }]}>
                  <Text
                    style={[
                      styles.specialistInitial,
                      {
                        color: selectedSpecialist === sp.id ? colors.primaryForeground : colors.primaryForeground,
                        fontFamily: "Tajawal_700Bold",
                      },
                    ]}
                  >
                    {sp.initial}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.specialistName,
                    {
                      color: selectedSpecialist === sp.id ? colors.primary : colors.mutedForeground,
                      fontFamily: "Tajawal_500Medium",
                    },
                  ]}
                >
                  {sp.nameAr}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.servicesSection}>
          <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            الخدمات
          </Text>

          {Object.entries(groupedServices).map(([catId, catServices]) => {
            const category = salon.serviceCategories.find((c) => c.id === catId);
            return (
              <View key={catId} style={styles.categoryGroup}>
                <Text style={[styles.categoryTitle, { color: colors.accent, fontFamily: "Tajawal_700Bold" }]}>
                  {category?.nameAr || catId}
                </Text>
                {catServices.map((service) => (
                  <View
                    key={service.id}
                    style={[styles.serviceCard, { backgroundColor: colors.card, borderRadius: colors.radius, borderColor: isInCart(service.id) ? colors.primary : colors.border }]}
                  >
                    <View style={styles.serviceInfo}>
                      <Text style={[styles.serviceName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
                        {service.nameAr}
                      </Text>
                      <View style={styles.serviceMetaRow}>
                        <Feather name="clock" size={12} color={colors.mutedForeground} />
                        <Text style={[styles.serviceMeta, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                          {service.durationAr}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.servicePriceArea}>
                      <Text style={[styles.servicePrice, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
                        {service.price} ر.س
                      </Text>
                      <Pressable
                        onPress={() => handleAdd(service)}
                        style={[
                          styles.addBtn,
                          {
                            backgroundColor: isInCart(service.id) ? colors.primary : colors.primary + "15",
                            borderRadius: colors.radius - 6,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.addBtnText,
                            {
                              color: isInCart(service.id) ? colors.primaryForeground : colors.primary,
                              fontFamily: "Tajawal_700Bold",
                            },
                          ]}
                        >
                          {isInCart(service.id) ? "+" : "أضيفي"}
                        </Text>
                      </Pressable>
                    </View>
                  </View>
                ))}
              </View>
            );
          })}
        </View>
      </ScrollView>

      {cartForSalon.length > 0 && (
        <View
          style={[
            styles.bottomBar,
            {
              backgroundColor: colors.card,
              paddingBottom: isWeb ? 34 : insets.bottom + 8,
              borderTopColor: colors.border,
            },
          ]}
        >
          <Pressable
            onPress={() => router.push("/slot-builder")}
            style={({ pressed }) => [{ flex: 1, opacity: pressed ? 0.9 : 1 }]}
          >
            <LinearGradient
              colors={[colors.primary, colors.roseGoldDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.nextBtn, { borderRadius: colors.radius }]}
            >
              <Feather name="arrow-left" size={18} color="#FFF" />
              <Text style={[styles.nextBtnText, { fontFamily: "Tajawal_700Bold" }]}>التالي</Text>
            </LinearGradient>
          </Pressable>
          <View style={styles.cartSummary}>
            <Text style={[styles.cartCount, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
              {cartForSalon.length} خدمات
            </Text>
            <Text style={[styles.cartPrice, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
              {cartTotal} ر.س
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroSection: {
    height: 220,
    position: "relative",
  },
  heroPlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  heroInitial: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  heroInitialText: {
    fontSize: 32,
  },
  heroOverlay: {
    position: "absolute",
    top: 0,
    left: 16,
    right: 16,
    bottom: 0,
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingTop: 12,
  },
  heroBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoSection: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 6,
  },
  salonName: {
    fontSize: 22,
    textAlign: "right",
  },
  infoRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 5,
  },
  infoText: {
    fontSize: 14,
  },
  infoSubText: {
    fontSize: 13,
  },
  dot: {
    fontSize: 14,
    marginHorizontal: 2,
  },
  addressText: {
    fontSize: 13,
    textAlign: "right",
  },
  toggleSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  toggleContainer: {
    flexDirection: "row-reverse",
    padding: 4,
  },
  toggleBtn: {
    flex: 1,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    gap: 6,
  },
  toggleText: {
    fontSize: 14,
  },
  addressInput: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    gap: 10,
  },
  addressField: {
    flex: 1,
    fontSize: 14,
    textAlign: "right",
  },
  specialistsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    textAlign: "right",
    marginBottom: 14,
  },
  specialistsList: {
    gap: 16,
  },
  specialistItem: {
    alignItems: "center",
    gap: 6,
    borderBottomWidth: 2,
    paddingBottom: 6,
  },
  specialistAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  specialistInitial: {
    fontSize: 20,
  },
  specialistName: {
    fontSize: 12,
  },
  servicesSection: {
    paddingHorizontal: 20,
  },
  categoryGroup: {
    marginBottom: 20,
  },
  categoryTitle: {
    fontSize: 15,
    textAlign: "right",
    marginBottom: 10,
  },
  serviceCard: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
  },
  serviceInfo: {
    flex: 1,
    gap: 4,
  },
  serviceName: {
    fontSize: 15,
    textAlign: "right",
  },
  serviceMetaRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 4,
  },
  serviceMeta: {
    fontSize: 12,
  },
  servicePriceArea: {
    alignItems: "center",
    gap: 8,
  },
  servicePrice: {
    fontSize: 15,
  },
  addBtn: {
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  addBtnText: {
    fontSize: 13,
  },
  bottomBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    gap: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 8,
  },
  cartSummary: {
    alignItems: "flex-end",
    gap: 2,
  },
  cartCount: {
    fontSize: 14,
  },
  cartPrice: {
    fontSize: 18,
  },
  nextBtn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    gap: 8,
  },
  nextBtnText: {
    color: "#FFF",
    fontSize: 16,
  },
});
