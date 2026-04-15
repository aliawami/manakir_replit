import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";

import { useBookings, type CompletedBooking } from "@/context/BookingsContext";
import { useColors } from "@/hooks/useColors";

type FilterType = "all" | "upcoming" | "completed" | "cancelled";

function BookingCard({ booking, onCancel }: { booking: CompletedBooking; onCancel: () => void }) {
  const colors = useColors();

  const statusColors: Record<string, string> = {
    upcoming: colors.primary,
    completed: "#4CAF50",
    cancelled: colors.destructive,
  };
  const statusLabels: Record<string, string> = {
    upcoming: "قادم",
    completed: "مكتمل",
    cancelled: "ملغي",
  };

  const handleCancel = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert("إلغاء الحجز", "هل تريدين إلغاء هذا الحجز؟", [
      { text: "لا", style: "cancel" },
      { text: "نعم", style: "destructive", onPress: onCancel },
    ]);
  };

  return (
    <View style={[styles.bookingCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
      <View style={styles.bookingHeader}>
        <View style={[styles.statusBadge, { backgroundColor: statusColors[booking.status] + "18", borderRadius: colors.radius - 8 }]}>
          <Text style={[styles.statusText, { color: statusColors[booking.status], fontFamily: "Tajawal_500Medium" }]}>
            {statusLabels[booking.status]}
          </Text>
        </View>
        <Text style={[styles.bookingSalon, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          {booking.salonNameAr}
        </Text>
      </View>

      <View style={styles.bookingServices}>
        {booking.slots.map((slot, i) => (
          <View key={i} style={styles.bookingServiceRow}>
            <Text style={[styles.bookingServicePrice, { color: colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
              {slot.price} ر.س
            </Text>
            <View style={styles.bookingServiceInfo}>
              <Text style={[styles.bookingServiceName, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                {slot.serviceNameAr}
              </Text>
              <Text style={[styles.bookingSpecialist, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                {slot.specialistNameAr}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.bookingDetails}>
        <View style={styles.detailRow}>
          <Text style={[styles.detailText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            {booking.date}
          </Text>
          <Feather name="calendar" size={13} color={colors.mutedForeground} />
        </View>
        <View style={styles.detailRow}>
          <Text style={[styles.detailText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            {booking.time}
          </Text>
          <Feather name="clock" size={13} color={colors.mutedForeground} />
        </View>
        {booking.isHomeVisit && (
          <View style={styles.detailRow}>
            <Text style={[styles.detailText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              خدمة منزلية
            </Text>
            <Feather name="home" size={13} color={colors.mutedForeground} />
          </View>
        )}
      </View>

      <View style={styles.bookingFooter}>
        {booking.status === "upcoming" && (
          <Pressable
            onPress={handleCancel}
            style={[styles.cancelBtn, { backgroundColor: colors.destructive + "12", borderRadius: colors.radius - 8 }]}
          >
            <Text style={[styles.cancelText, { color: colors.destructive, fontFamily: "Tajawal_500Medium" }]}>
              إلغاء
            </Text>
          </Pressable>
        )}
        <Text style={[styles.bookingTotal, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
          {booking.totalPrice} ر.س
        </Text>
      </View>
    </View>
  );
}

export default function BookingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { bookings, cancelBooking } = useBookings();
  const [filter, setFilter] = useState<FilterType>("all");
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const filters: { key: FilterType; label: string }[] = [
    { key: "all", label: "الكل" },
    { key: "upcoming", label: "قادمة" },
    { key: "completed", label: "مكتملة" },
    { key: "cancelled", label: "ملغية" },
  ];

  const filteredBookings = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPadding + 16 }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          حجوزاتي
        </Text>
      </View>

      <View style={styles.filterRow}>
        {filters.map((f) => (
          <Pressable
            key={f.key}
            onPress={() => setFilter(f.key)}
            style={[
              styles.filterPill,
              {
                backgroundColor: filter === f.key ? colors.primary : colors.card,
                borderRadius: colors.radius - 4,
                borderColor: filter === f.key ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.filterText,
                {
                  color: filter === f.key ? colors.primaryForeground : colors.mutedForeground,
                  fontFamily: "Tajawal_500Medium",
                },
              ]}
            >
              {f.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filteredBookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: isWeb ? 84 + 34 : 100 }]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <BookingCard booking={item} onCancel={() => cancelBooking(item.id)} />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="calendar" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
              لا توجد حجوزات
            </Text>
            <Text style={[styles.emptySubtext, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              ابدأي بحجز خدمة من صالون
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, marginBottom: 16 },
  title: { fontSize: 28, textAlign: "right" },
  filterRow: { flexDirection: "row-reverse", paddingHorizontal: 20, gap: 8, marginBottom: 16 },
  filterPill: { paddingHorizontal: 16, paddingVertical: 8, borderWidth: 1 },
  filterText: { fontSize: 13 },
  list: { paddingHorizontal: 20 },
  bookingCard: {
    padding: 16, marginBottom: 14,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  bookingHeader: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  bookingSalon: { fontSize: 16, textAlign: "right" },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { fontSize: 11 },
  bookingServices: { gap: 8, marginBottom: 12 },
  bookingServiceRow: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center" },
  bookingServiceInfo: { alignItems: "flex-end" },
  bookingServiceName: { fontSize: 14 },
  bookingSpecialist: { fontSize: 11, marginTop: 1 },
  bookingServicePrice: { fontSize: 13 },
  bookingDetails: { gap: 6, marginBottom: 12 },
  detailRow: { flexDirection: "row-reverse", alignItems: "center", gap: 6 },
  detailText: { fontSize: 13 },
  bookingFooter: {
    flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center",
    borderTopWidth: 1, borderTopColor: "rgba(0,0,0,0.05)", paddingTop: 12,
  },
  bookingTotal: { fontSize: 17 },
  cancelBtn: { paddingHorizontal: 16, paddingVertical: 6 },
  cancelText: { fontSize: 12 },
  empty: { alignItems: "center", justifyContent: "center", paddingTop: 80, gap: 12 },
  emptyText: { fontSize: 16 },
  emptySubtext: { fontSize: 13 },
});
