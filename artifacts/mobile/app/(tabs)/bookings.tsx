import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BookingCard } from "@/components/BookingCard";
import { useBookings } from "@/context/BookingsContext";
import { useColors } from "@/hooks/useColors";

type FilterType = "all" | "upcoming" | "completed" | "cancelled";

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

  const filteredBookings = filter === "all"
    ? bookings
    : bookings.filter((b) => b.status === filter);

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
              ابدأي بحجز خدمة جديدة
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    textAlign: "right",
  },
  filterRow: {
    flexDirection: "row-reverse",
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 16,
  },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 13,
  },
  list: {
    paddingHorizontal: 20,
  },
  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
  },
  emptySubtext: {
    fontSize: 13,
  },
});
