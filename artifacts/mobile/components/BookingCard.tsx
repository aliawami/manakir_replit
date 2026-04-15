import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Alert, Platform, Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Booking } from "@/context/BookingsContext";

interface Props {
  booking: Booking;
  onCancel: () => void;
}

export function BookingCard({ booking, onCancel }: Props) {
  const colors = useColors();

  const statusColors = {
    upcoming: colors.primary,
    completed: "#4CAF50",
    cancelled: colors.destructive,
  };

  const statusLabels = {
    upcoming: "قادم",
    completed: "مكتمل",
    cancelled: "ملغي",
  };

  const handleCancel = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      "الغاء الحجز",
      "هل تريدين الغاء هذا الحجز؟",
      [
        { text: "لا", style: "cancel" },
        { text: "نعم", style: "destructive", onPress: onCancel },
      ]
    );
  };

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
      <View style={styles.header}>
        <View style={[styles.statusBadge, { backgroundColor: statusColors[booking.status] + "20", borderRadius: colors.radius - 8 }]}>
          <Text style={[styles.statusText, { color: statusColors[booking.status], fontFamily: "Tajawal_500Medium" }]}>
            {statusLabels[booking.status]}
          </Text>
        </View>
        <Text style={[styles.serviceName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          {booking.serviceNameAr}
        </Text>
      </View>

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Text style={[styles.detailText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            {booking.artistNameAr}
          </Text>
          <Feather name="user" size={14} color={colors.mutedForeground} />
        </View>
        <View style={styles.detailRow}>
          <Text style={[styles.detailText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            {booking.salonNameAr}
          </Text>
          <Feather name="map-pin" size={14} color={colors.mutedForeground} />
        </View>
        <View style={styles.detailRow}>
          <Text style={[styles.detailText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            {booking.date} - {booking.time}
          </Text>
          <Feather name="calendar" size={14} color={colors.mutedForeground} />
        </View>
      </View>

      <View style={styles.footer}>
        {booking.status === "upcoming" && (
          <Pressable
            onPress={handleCancel}
            style={({ pressed }) => [
              styles.cancelBtn,
              {
                backgroundColor: colors.destructive + "15",
                borderRadius: colors.radius - 8,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Text style={[styles.cancelText, { color: colors.destructive, fontFamily: "Tajawal_500Medium" }]}>
              الغاء
            </Text>
          </Pressable>
        )}
        <Text style={[styles.priceText, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
          {booking.price} ر.س
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  serviceName: {
    fontSize: 16,
    textAlign: "right",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 11,
  },
  details: {
    gap: 8,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
  },
  detailText: {
    fontSize: 13,
  },
  footer: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
    paddingTop: 12,
  },
  priceText: {
    fontSize: 16,
  },
  cancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  cancelText: {
    fontSize: 12,
  },
});
