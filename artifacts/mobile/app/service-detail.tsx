import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useBookings } from "@/context/BookingsContext";
import { artists, services, timeSlots } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

const upcomingDates = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i + 1);
  return {
    full: d.toLocaleDateString("ar-SA", { year: "numeric", month: "long", day: "numeric" }),
    day: d.toLocaleDateString("ar-SA", { weekday: "short" }),
    date: d.getDate().toString(),
    iso: d.toISOString().split("T")[0],
  };
});

export default function ServiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { addBooking, walletBalance } = useBookings();
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const isWeb = Platform.OS === "web";

  const topPadding = isWeb ? 67 : insets.top;

  const service = services.find((s) => s.id === id);
  const artist = service ? artists.find((a) => a.id === service.artistId) : null;

  if (!service || !artist) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPadding }]}>
        <Text style={{ color: colors.foreground, textAlign: "center", marginTop: 100 }}>
          الخدمة غير موجودة
        </Text>
      </View>
    );
  }

  const handleBook = () => {
    if (!selectedTime) {
      Alert.alert("تنبيه", "الرجاء اختيار وقت الموعد");
      return;
    }

    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    addBooking({
      serviceName: service.name,
      serviceNameAr: service.nameAr,
      artistName: artist.name,
      artistNameAr: artist.nameAr,
      salonName: artist.salonName,
      salonNameAr: artist.salonNameAr,
      date: upcomingDates[selectedDate].full,
      time: selectedTime,
      price: service.price,
      status: "upcoming",
    });

    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    Alert.alert(
      "تم الحجز بنجاح",
      `تم حجز ${service.nameAr} يوم ${upcomingDates[selectedDate].full} الساعة ${selectedTime}`,
      [{ text: "حسنا", onPress: () => router.back() }]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ paddingTop: topPadding, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <View />
          <Pressable
            onPress={() => router.back()}
            style={[styles.backBtn, { backgroundColor: colors.card, borderRadius: colors.radius - 4 }]}
          >
            <Feather name="arrow-right" size={20} color={colors.foreground} />
          </Pressable>
        </View>

        <View style={[styles.serviceHeader, { paddingHorizontal: 20 }]}>
          <View style={[styles.imagePlaceholder, { backgroundColor: colors.secondary, borderRadius: colors.radius }]}>
            <Feather name="image" size={40} color={colors.mutedForeground} />
          </View>
          <Text style={[styles.serviceName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            {service.nameAr}
          </Text>
          <Text style={[styles.serviceDesc, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            {service.descriptionAr}
          </Text>

          <View style={styles.metaRow}>
            <View style={[styles.metaItem, { backgroundColor: colors.secondary, borderRadius: colors.radius - 4 }]}>
              <Feather name="clock" size={14} color={colors.primary} />
              <Text style={[styles.metaText, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                {service.durationAr}
              </Text>
            </View>
            <View style={[styles.metaItem, { backgroundColor: colors.secondary, borderRadius: colors.radius - 4 }]}>
              <Feather name="star" size={14} color={colors.roseGold} />
              <Text style={[styles.metaText, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                {service.rating} ({service.reviewCount})
              </Text>
            </View>
          </View>
        </View>

        <View style={[styles.artistSection, { paddingHorizontal: 20 }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            الفنانة
          </Text>
          <View style={[styles.artistCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
            <View style={[styles.artistAvatar, { backgroundColor: colors.roseGoldLight, borderRadius: 24 }]}>
              <Text style={[styles.artistAvatarText, { color: colors.primaryForeground, fontFamily: "Tajawal_700Bold" }]}>
                {artist.nameAr.charAt(0)}
              </Text>
            </View>
            <View style={styles.artistInfo}>
              <View style={styles.artistNameRow}>
                <Text style={[styles.artistName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
                  {artist.nameAr}
                </Text>
                {artist.verified && (
                  <View style={[styles.verifiedBadge, { backgroundColor: colors.primary }]}>
                    <Feather name="check" size={10} color="#FFF" />
                  </View>
                )}
              </View>
              <Text style={[styles.artistSalon, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                {artist.salonNameAr}
              </Text>
            </View>
          </View>
        </View>

        <View style={[styles.dateSection, { paddingHorizontal: 20 }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            اختاري التاريخ
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {upcomingDates.map((d, i) => (
              <Pressable
                key={d.iso}
                onPress={() => {
                  setSelectedDate(i);
                  if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }}
                style={[
                  styles.dateCard,
                  {
                    backgroundColor: selectedDate === i ? colors.primary : colors.card,
                    borderColor: selectedDate === i ? colors.primary : colors.border,
                    borderRadius: colors.radius,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.dateDay,
                    {
                      color: selectedDate === i ? colors.primaryForeground : colors.mutedForeground,
                      fontFamily: "Tajawal_400Regular",
                    },
                  ]}
                >
                  {d.day}
                </Text>
                <Text
                  style={[
                    styles.dateNum,
                    {
                      color: selectedDate === i ? colors.primaryForeground : colors.foreground,
                      fontFamily: "Tajawal_700Bold",
                    },
                  ]}
                >
                  {d.date}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={[styles.timeSection, { paddingHorizontal: 20 }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            اختاري الوقت
          </Text>
          <View style={styles.timeGrid}>
            {timeSlots.slice(0, 12).map((time) => (
              <Pressable
                key={time}
                onPress={() => {
                  setSelectedTime(time);
                  if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }}
                style={[
                  styles.timeSlot,
                  {
                    backgroundColor: selectedTime === time ? colors.primary : colors.card,
                    borderColor: selectedTime === time ? colors.primary : colors.border,
                    borderRadius: colors.radius - 4,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.timeText,
                    {
                      color: selectedTime === time ? colors.primaryForeground : colors.foreground,
                      fontFamily: "Tajawal_500Medium",
                    },
                  ]}
                >
                  {time}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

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
          onPress={handleBook}
          style={({ pressed }) => [
            styles.bookBtn,
            {
              borderRadius: colors.radius,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
        >
          <LinearGradient
            colors={[colors.primary, colors.roseGoldDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.bookGradient, { borderRadius: colors.radius }]}
          >
            <Text style={[styles.bookBtnText, { fontFamily: "Tajawal_700Bold" }]}>
              احجزي الان
            </Text>
          </LinearGradient>
        </Pressable>
        <View style={styles.priceInfo}>
          <Text style={[styles.priceLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            السعر
          </Text>
          <Text style={[styles.priceValue, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
            {service.price} ر.س
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  serviceHeader: {
    marginBottom: 24,
  },
  imagePlaceholder: {
    height: 200,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  serviceName: {
    fontSize: 24,
    textAlign: "right",
    marginBottom: 8,
  },
  serviceDesc: {
    fontSize: 14,
    textAlign: "right",
    lineHeight: 22,
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: "row-reverse",
    gap: 10,
  },
  metaItem: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
  },
  metaText: {
    fontSize: 13,
  },
  artistSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    textAlign: "right",
    marginBottom: 14,
  },
  artistCard: {
    flexDirection: "row-reverse",
    alignItems: "center",
    padding: 14,
    gap: 12,
  },
  artistAvatar: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  artistAvatarText: {
    fontSize: 18,
  },
  artistInfo: {
    flex: 1,
    alignItems: "flex-end",
  },
  artistNameRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
  },
  artistName: {
    fontSize: 15,
  },
  verifiedBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  artistSalon: {
    fontSize: 12,
    marginTop: 2,
  },
  dateSection: {
    marginBottom: 24,
  },
  dateCard: {
    width: 64,
    alignItems: "center",
    paddingVertical: 14,
    marginLeft: 10,
    borderWidth: 1,
  },
  dateDay: {
    fontSize: 11,
    marginBottom: 4,
  },
  dateNum: {
    fontSize: 18,
  },
  timeSection: {
    marginBottom: 24,
  },
  timeGrid: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    gap: 10,
  },
  timeSlot: {
    width: "30%",
    alignItems: "center",
    paddingVertical: 10,
    borderWidth: 1,
  },
  timeText: {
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
  },
  priceInfo: {
    alignItems: "flex-end",
  },
  priceLabel: {
    fontSize: 11,
  },
  priceValue: {
    fontSize: 20,
  },
  bookBtn: {
    flex: 1,
  },
  bookGradient: {
    paddingVertical: 14,
    alignItems: "center",
  },
  bookBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
  },
});
