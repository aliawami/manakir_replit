import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Alert,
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
import { useColors } from "@/hooks/useColors";

interface StarRatingProps {
  rating: number;
  onRate: (star: number) => void;
  size?: number;
}

function StarRating({ rating, onRate, size = 32 }: StarRatingProps) {
  const colors = useColors();

  return (
    <View style={styles.starsRow}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Pressable
          key={star}
          onPress={() => {
            if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onRate(star);
          }}
          style={styles.starBtn}
        >
          <Feather
            name="star"
            size={size}
            color={star <= rating ? colors.roseGold : colors.border}
            style={{ ...(star <= rating ? {} : {}), }}
          />
          {star <= rating && (
            <View style={[StyleSheet.absoluteFill, { alignItems: "center", justifyContent: "center" }]}>
              <Feather name="star" size={size} color={colors.roseGold} />
            </View>
          )}
        </Pressable>
      ))}
    </View>
  );
}

export default function RatingScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { bookings, markRated } = useBookings();
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const booking = bookings.find((b) => b.id === bookingId);

  const uniqueSpecialists = useMemo(() => {
    if (!booking) return [];
    const seen = new Set<string>();
    return booking.slots
      .filter((s) => {
        if (seen.has(s.specialistNameAr)) return false;
        seen.add(s.specialistNameAr);
        return true;
      })
      .map((s) => s.specialistNameAr);
  }, [booking]);

  const [specialistRatings, setSpecialistRatings] = useState<Record<string, number>>({});
  const [specialistComments, setSpecialistComments] = useState<Record<string, string>>({});
  const [overallRating, setOverallRating] = useState(0);

  const handleSubmit = () => {
    if (overallRating === 0) {
      Alert.alert("تنبيه", "الرجاء تقييم التجربة الكلية");
      return;
    }
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    if (booking) markRated(booking.id);
    Alert.alert(
      "شكراً لتقييمك!",
      "تم إرسال تقييمك بنجاح. نقدّر ملاحظاتك.",
      [{ text: "حسناً", onPress: () => router.back() }]
    );
  };

  if (!booking) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPadding }]}>
        <View style={styles.emptyState}>
          <Feather name="star" size={48} color={colors.mutedForeground} />
          <Text style={[styles.emptyText, { color: colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
            الحجز غير موجود
          </Text>
          <Pressable onPress={() => router.back()}>
            <Text style={[styles.emptyLink, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>العودة</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { paddingTop: topPadding + 12 }]}>
          <View style={{ width: 40 }} />
          <Text style={[styles.headerTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            قيّمي تجربتك
          </Text>
          <Pressable onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: colors.card, borderRadius: colors.radius - 4 }]}>
            <Feather name="arrow-right" size={20} color={colors.foreground} />
          </Pressable>
        </View>

        <View style={[styles.bookingInfo, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <Text style={[styles.bookingSalon, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            {booking.salonNameAr}
          </Text>
          <View style={styles.bookingDateRow}>
            <Text style={[styles.bookingDate, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              {booking.date} · {booking.time}
            </Text>
            <Feather name="calendar" size={13} color={colors.mutedForeground} />
          </View>
        </View>

        <View style={styles.specialistsSection}>
          {uniqueSpecialists.map((name) => (
            <View key={name} style={[styles.specialistCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
              <View style={styles.specialistHeader}>
                <View style={[styles.specialistAvatar, { backgroundColor: colors.roseGoldLight }]}>
                  <Text style={[styles.specialistInitial, { color: colors.primaryForeground, fontFamily: "Tajawal_700Bold" }]}>
                    {name.charAt(0)}
                  </Text>
                </View>
                <Text style={[styles.specialistName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
                  {name}
                </Text>
              </View>

              <StarRating
                rating={specialistRatings[name] || 0}
                onRate={(star) => setSpecialistRatings((prev) => ({ ...prev, [name]: star }))}
              />

              <View
                style={[
                  styles.commentField,
                  { backgroundColor: colors.secondary, borderRadius: colors.radius - 6 },
                ]}
              >
                <TextInput
                  value={specialistComments[name] || ""}
                  onChangeText={(text) => setSpecialistComments((prev) => ({ ...prev, [name]: text }))}
                  placeholder="أضيفي تعليقاً..."
                  placeholderTextColor={colors.mutedForeground}
                  multiline
                  style={[styles.commentInput, { color: colors.foreground, fontFamily: "Tajawal_400Regular" }]}
                />
              </View>
            </View>
          ))}
        </View>

        <View style={[styles.overallSection, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <Text style={[styles.overallTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            التجربة الكلية
          </Text>
          <Text style={[styles.overallSubtitle, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            كيف كانت تجربتك بشكل عام؟
          </Text>
          <StarRating
            rating={overallRating}
            onRate={setOverallRating}
            size={38}
          />
          {overallRating > 0 && (
            <Text style={[styles.ratingLabel, { color: colors.primary, fontFamily: "Tajawal_500Medium" }]}>
              {overallRating === 5 ? "ممتازة!" : overallRating === 4 ? "جيدة جداً" : overallRating === 3 ? "جيدة" : overallRating === 2 ? "مقبولة" : "ضعيفة"}
            </Text>
          )}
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
          onPress={handleSubmit}
          style={({ pressed }) => [{ flex: 1, opacity: pressed ? 0.9 : 1 }]}
        >
          <LinearGradient
            colors={[colors.primary, colors.roseGoldDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.submitBtn, { borderRadius: colors.radius }]}
          >
            <Text style={[styles.submitBtnText, { fontFamily: "Tajawal_700Bold" }]}>
              إرسال التقييم
            </Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 20, marginBottom: 20,
  },
  headerTitle: { fontSize: 20 },
  backBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  emptyState: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  emptyText: { fontSize: 16 },
  emptyLink: { fontSize: 14, marginTop: 8 },

  bookingInfo: {
    marginHorizontal: 20, padding: 16, marginBottom: 20, alignItems: "center", gap: 8,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  bookingSalon: { fontSize: 18 },
  bookingDateRow: { flexDirection: "row-reverse", alignItems: "center", gap: 6 },
  bookingDate: { fontSize: 13 },

  specialistsSection: { paddingHorizontal: 20, gap: 14, marginBottom: 20 },
  specialistCard: {
    padding: 18, gap: 14,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  specialistHeader: { flexDirection: "row-reverse", alignItems: "center", gap: 12 },
  specialistAvatar: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  specialistInitial: { fontSize: 18 },
  specialistName: { fontSize: 16 },

  starsRow: { flexDirection: "row", justifyContent: "center", gap: 8 },
  starBtn: { padding: 2 },

  commentField: { paddingHorizontal: 14, paddingVertical: 10, minHeight: 60 },
  commentInput: { fontSize: 13, textAlign: "right", textAlignVertical: "top" },

  overallSection: {
    marginHorizontal: 20, padding: 20, alignItems: "center", gap: 12, marginBottom: 20,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  overallTitle: { fontSize: 18 },
  overallSubtitle: { fontSize: 13 },
  ratingLabel: { fontSize: 15, marginTop: 4 },

  bottomBar: {
    position: "absolute", left: 0, right: 0, bottom: 0,
    paddingHorizontal: 20, paddingTop: 12, borderTopWidth: 1,
    shadowColor: "#000", shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 8,
  },
  submitBtn: { alignItems: "center", justifyContent: "center", paddingVertical: 16 },
  submitBtnText: { color: "#FFF", fontSize: 17 },
});
