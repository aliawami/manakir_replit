import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useProvider } from "@/context/ProviderContext";
import { useColors } from "@/hooks/useColors";

type BookingFilter = "all" | "scheduled" | "new_request" | "checked_in" | "completed" | "cancelled";

export default function ProviderBookingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { bookings } = useProvider();
  const [filter, setFilter] = useState<BookingFilter>("all");
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const filters: { key: BookingFilter; label: string }[] = [
    { key: "all", label: "الكل" },
    { key: "new_request", label: "طلبات جديدة" },
    { key: "scheduled", label: "مجدولة" },
    { key: "checked_in", label: "جارية" },
    { key: "completed", label: "مكتملة" },
    { key: "cancelled", label: "ملغية" },
  ];

  const filteredBookings = useMemo(() => {
    if (filter === "all") return bookings;
    return bookings.filter((b) => b.status === filter);
  }, [bookings, filter]);

  const statusLabel = (status: string) => {
    switch (status) {
      case "scheduled": return "مجدول";
      case "new_request": return "طلب جديد";
      case "checked_in": return "جارية";
      case "completed": return "مكتمل";
      case "cancelled": return "ملغي";
      default: return "";
    }
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "scheduled": return colors.plum;
      case "new_request": return "#FF9800";
      case "checked_in": return "#2196F3";
      case "completed": return "#8A8A8A";
      case "cancelled": return colors.destructive;
      default: return colors.mutedForeground;
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPadding + 16, paddingBottom: isWeb ? 84 + 34 : 100 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          الحجوزات
        </Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
        {filters.map((f) => (
          <Pressable
            key={f.key}
            onPress={() => { setFilter(f.key); if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
            style={[
              styles.filterPill,
              {
                backgroundColor: filter === f.key ? colors.plum : colors.card,
                borderColor: filter === f.key ? colors.plum : colors.border,
                borderRadius: colors.radius - 6,
              },
            ]}
          >
            <Text
              style={[
                styles.filterText,
                {
                  color: filter === f.key ? "#FFF" : colors.mutedForeground,
                  fontFamily: "Tajawal_500Medium",
                },
              ]}
            >
              {f.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.bookingsList}>
        {filteredBookings.length === 0 ? (
          <View style={[styles.emptyCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
            <Feather name="inbox" size={40} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
              لا توجد حجوزات
            </Text>
          </View>
        ) : (
          filteredBookings.map((b) => (
            <Pressable
              key={b.id}
              onPress={() => router.push({ pathname: "/provider-booking-detail", params: { id: b.id } })}
              style={({ pressed }) => [
                styles.bookingCard,
                { backgroundColor: colors.card, borderRadius: colors.radius, opacity: pressed ? 0.95 : 1 },
              ]}
            >
              <View style={styles.cardTop}>
                <View style={styles.cardBadges}>
                  <View style={[styles.badge, { backgroundColor: statusColor(b.status) + "15", borderRadius: colors.radius - 8 }]}>
                    <Text style={[styles.badgeText, { color: statusColor(b.status), fontFamily: "Tajawal_500Medium" }]}>
                      {statusLabel(b.status)}
                    </Text>
                  </View>
                  <View style={[styles.badge, { backgroundColor: b.isHomeVisit ? colors.primary + "15" : colors.plum + "15", borderRadius: colors.radius - 8 }]}>
                    <Text style={[styles.badgeText, { color: b.isHomeVisit ? colors.primary : colors.plum, fontFamily: "Tajawal_500Medium" }]}>
                      {b.isHomeVisit ? "منزلية" : "في الصالون"}
                    </Text>
                  </View>
                </View>
                <View style={styles.cardCustomer}>
                  <View style={[styles.custAvatar, { backgroundColor: colors.roseGoldLight }]}>
                    <Text style={[styles.custInitial, { color: colors.primaryForeground, fontFamily: "Tajawal_700Bold" }]}>
                      {b.customerNameAr.charAt(0)}
                    </Text>
                  </View>
                  <View style={styles.custInfo}>
                    <Text style={[styles.custName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
                      {b.customerNameAr}
                    </Text>
                    <Text style={[styles.custRef, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                      {b.referenceNumber}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={[styles.cardMeta, { borderTopColor: colors.border }]}>
                <View style={styles.metaItem}>
                  <Text style={[styles.metaValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>{b.totalPrice} ر.س</Text>
                  <Feather name="tag" size={12} color={colors.mutedForeground} />
                </View>
                <View style={styles.metaItem}>
                  <Text style={[styles.metaValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>{b.slotsCount} خدمات</Text>
                  <Feather name="layers" size={12} color={colors.mutedForeground} />
                </View>
                <View style={styles.metaItem}>
                  <Text style={[styles.metaValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>{b.startTime}</Text>
                  <Feather name="clock" size={12} color={colors.mutedForeground} />
                </View>
              </View>
            </Pressable>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, marginBottom: 14 },
  title: { fontSize: 28, textAlign: "right" },
  filterRow: { flexDirection: "row-reverse", paddingHorizontal: 20, gap: 8, marginBottom: 18 },
  filterPill: { paddingHorizontal: 14, paddingVertical: 7, borderWidth: 1 },
  filterText: { fontSize: 12 },
  bookingsList: { paddingHorizontal: 20 },
  emptyCard: { padding: 40, alignItems: "center", gap: 12 },
  emptyText: { fontSize: 14 },
  bookingCard: {
    marginBottom: 12, overflow: "hidden",
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  cardTop: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "flex-start", padding: 16 },
  cardCustomer: { flexDirection: "row-reverse", alignItems: "center", gap: 10 },
  custAvatar: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  custInitial: { fontSize: 14 },
  custInfo: { alignItems: "flex-end", gap: 2 },
  custName: { fontSize: 15 },
  custRef: { fontSize: 11 },
  cardBadges: { gap: 4, alignItems: "flex-start" },
  badge: { paddingHorizontal: 8, paddingVertical: 3 },
  badgeText: { fontSize: 10 },
  cardMeta: { flexDirection: "row-reverse", justifyContent: "space-around", paddingVertical: 10, borderTopWidth: 1, marginHorizontal: 16 },
  metaItem: { flexDirection: "row-reverse", alignItems: "center", gap: 4 },
  metaValue: { fontSize: 12 },
});
