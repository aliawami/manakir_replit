import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useProvider } from "@/context/ProviderContext";
import { useColors } from "@/hooks/useColors";

export default function ProviderWalletScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { monthRevenue, bookings } = useProvider();
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const completedBookings = bookings.filter((b) => b.status === "completed");
  const totalEarned = completedBookings.reduce((sum, b) => sum + b.totalPrice, 0);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPadding + 16, paddingBottom: isWeb ? 84 + 34 : 100 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          المحفظة
        </Text>
      </View>

      <LinearGradient
        colors={[colors.plum, colors.plumLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.balanceCard, { borderRadius: colors.radius, marginHorizontal: 20 }]}
      >
        <Text style={[styles.balanceLabel, { fontFamily: "Tajawal_400Regular" }]}>إيرادات الشهر</Text>
        <Text style={[styles.balanceAmount, { fontFamily: "Tajawal_700Bold" }]}>
          {monthRevenue.toLocaleString("ar-SA")} ر.س
        </Text>
      </LinearGradient>

      <View style={styles.summaryRow}>
        <View style={[styles.summaryCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <Text style={[styles.summaryValue, { color: "#4CAF50", fontFamily: "Tajawal_700Bold" }]}>{totalEarned}</Text>
          <Text style={[styles.summaryLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>محصّل (ر.س)</Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <Text style={[styles.summaryValue, { color: colors.plum, fontFamily: "Tajawal_700Bold" }]}>{completedBookings.length}</Text>
          <Text style={[styles.summaryLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>خدمات مكتملة</Text>
        </View>
      </View>

      <View style={[styles.comingSoon, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        <Feather name="clock" size={40} color={colors.mutedForeground} />
        <Text style={[styles.comingSoonText, { color: colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
          تفاصيل التحويلات ستتوفر قريباً
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, marginBottom: 16 },
  title: { fontSize: 28, textAlign: "right" },
  balanceCard: { padding: 24, alignItems: "center", marginBottom: 20 },
  balanceLabel: { fontSize: 14, color: "rgba(255,255,255,0.7)", marginBottom: 8 },
  balanceAmount: { fontSize: 34, color: "#FFF" },
  summaryRow: { flexDirection: "row-reverse", paddingHorizontal: 20, gap: 12, marginBottom: 24 },
  summaryCard: {
    flex: 1, padding: 16, alignItems: "center", gap: 4,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  summaryValue: { fontSize: 22 },
  summaryLabel: { fontSize: 11 },
  comingSoon: {
    marginHorizontal: 20, padding: 40, alignItems: "center", gap: 12,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  comingSoonText: { fontSize: 14 },
});
