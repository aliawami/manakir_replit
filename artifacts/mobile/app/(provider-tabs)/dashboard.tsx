import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React from "react";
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

import { useProvider } from "@/context/ProviderContext";
import { useColors } from "@/hooks/useColors";

export default function DashboardScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { salonName, todayBookingsCount, monthRevenue, rating, bookings, approveBooking, rejectBooking } = useProvider();
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const upcomingBookings = bookings.filter((b) => b.status === "scheduled" || b.status === "new_request");

  const handleApprove = (id: string) => {
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    approveBooking(id);
  };

  const handleReject = (id: string) => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert("رفض الحجز", "هل تريدين رفض هذا الحجز؟", [
      { text: "لا", style: "cancel" },
      { text: "نعم، رفض", style: "destructive", onPress: () => rejectBooking(id) },
    ]);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: isWeb ? 84 + 34 : 100 }}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient
        colors={[colors.plum, colors.plumLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.headerGradient, { paddingTop: topPadding + 16 }]}
      >
        <View style={styles.headerRow}>
          <Pressable
            onPress={() => router.push("/(tabs)")}
            style={[styles.notifBtn, { backgroundColor: "rgba(255,255,255,0.15)" }]}
          >
            <Feather name="arrow-left" size={18} color="rgba(255,255,255,0.9)" />
          </Pressable>
          <View style={styles.headerInfo}>
            <Text style={[styles.salonName, { fontFamily: "Tajawal_700Bold" }]}>{salonName}</Text>
            <Text style={[styles.welcomeText, { fontFamily: "Tajawal_400Regular" }]}>مرحباً بك</Text>
          </View>
          <View style={[styles.salonAvatar, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
            <Text style={[styles.salonInitial, { fontFamily: "Tajawal_700Bold" }]}>ص</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <View style={[styles.statIconCircle, { backgroundColor: colors.plum + "12" }]}>
            <Feather name="calendar" size={16} color={colors.plum} />
          </View>
          <Text style={[styles.statValue, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            {todayBookingsCount}
          </Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            حجوزات اليوم
          </Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <View style={[styles.statIconCircle, { backgroundColor: "#4CAF50" + "12" }]}>
            <Feather name="trending-up" size={16} color="#4CAF50" />
          </View>
          <Text style={[styles.statValue, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            {monthRevenue.toLocaleString("ar-SA")}
          </Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            إيرادات الشهر (ر.س)
          </Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <View style={[styles.statIconCircle, { backgroundColor: "#FF9800" + "12" }]}>
            <Feather name="star" size={16} color="#FF9800" />
          </View>
          <Text style={[styles.statValue, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            {rating} ⭐
          </Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            التقييم
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          الحجوزات القادمة
        </Text>

        {upcomingBookings.length === 0 ? (
          <View style={[styles.emptyCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
            <Feather name="calendar" size={40} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
              لا توجد حجوزات قادمة
            </Text>
          </View>
        ) : (
          upcomingBookings.map((booking) => (
            <Pressable
              key={booking.id}
              onPress={() => router.push({ pathname: "/provider-booking-detail", params: { id: booking.id } })}
              style={({ pressed }) => [
                styles.bookingCard,
                { backgroundColor: colors.card, borderRadius: colors.radius, opacity: pressed ? 0.95 : 1 },
              ]}
            >
              <View style={styles.bookingHeader}>
                <View style={styles.bookingBadges}>
                  <View
                    style={[
                      styles.visitBadge,
                      {
                        backgroundColor: booking.isHomeVisit ? colors.primary + "15" : colors.plum + "15",
                        borderRadius: colors.radius - 8,
                      },
                    ]}
                  >
                    <Feather
                      name={booking.isHomeVisit ? "home" : "map-pin"}
                      size={11}
                      color={booking.isHomeVisit ? colors.primary : colors.plum}
                    />
                    <Text
                      style={[
                        styles.visitBadgeText,
                        {
                          color: booking.isHomeVisit ? colors.primary : colors.plum,
                          fontFamily: "Tajawal_500Medium",
                        },
                      ]}
                    >
                      {booking.isHomeVisit ? "منزلية" : "في الصالون"}
                    </Text>
                  </View>
                  {booking.status === "new_request" && (
                    <View style={[styles.statusBadge, { backgroundColor: "#FF9800" + "15", borderRadius: colors.radius - 8 }]}>
                      <Text style={[styles.statusBadgeText, { color: "#FF9800", fontFamily: "Tajawal_700Bold" }]}>
                        طلب جديد
                      </Text>
                    </View>
                  )}
                  {booking.status === "scheduled" && (
                    <View style={[styles.statusBadge, { backgroundColor: colors.plum + "15", borderRadius: colors.radius - 8 }]}>
                      <Text style={[styles.statusBadgeText, { color: colors.plum, fontFamily: "Tajawal_500Medium" }]}>
                        مجدول
                      </Text>
                    </View>
                  )}
                </View>
                <View style={styles.bookingCustomer}>
                  <View style={[styles.customerAvatar, { backgroundColor: colors.roseGoldLight }]}>
                    <Text style={[styles.customerInitial, { color: colors.primaryForeground, fontFamily: "Tajawal_700Bold" }]}>
                      {booking.customerNameAr.charAt(0)}
                    </Text>
                  </View>
                  <Text style={[styles.customerName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
                    {booking.customerNameAr}
                  </Text>
                </View>
              </View>

              <View style={[styles.bookingDetails, { borderTopColor: colors.border }]}>
                <View style={styles.detailItem}>
                  <Text style={[styles.detailValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                    {booking.slotsCount} خدمات
                  </Text>
                  <Feather name="layers" size={13} color={colors.mutedForeground} />
                </View>
                <View style={styles.detailItem}>
                  <Text style={[styles.detailValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                    {booking.totalDuration} د
                  </Text>
                  <Feather name="clock" size={13} color={colors.mutedForeground} />
                </View>
                <View style={styles.detailItem}>
                  <Text style={[styles.detailValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                    {booking.startTime}
                  </Text>
                  <Feather name="play" size={13} color={colors.mutedForeground} />
                </View>
              </View>

              {booking.status === "new_request" && (
                <View style={[styles.actionRow, { borderTopColor: colors.border }]}>
                  <Pressable
                    onPress={(e) => { e.stopPropagation(); handleReject(booking.id); }}
                    style={[styles.rejectBtn, { borderColor: colors.destructive, borderRadius: colors.radius - 6 }]}
                  >
                    <Text style={[styles.rejectBtnText, { color: colors.destructive, fontFamily: "Tajawal_700Bold" }]}>
                      رفض
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={(e) => { e.stopPropagation(); handleApprove(booking.id); }}
                    style={[styles.approveBtn, { backgroundColor: colors.plum, borderRadius: colors.radius - 6 }]}
                  >
                    <Text style={[styles.approveBtnText, { fontFamily: "Tajawal_700Bold" }]}>
                      قبول
                    </Text>
                  </Pressable>
                </View>
              )}
            </Pressable>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerGradient: { paddingHorizontal: 20, paddingBottom: 24 },
  headerRow: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" },
  headerInfo: { flex: 1, alignItems: "flex-end", marginRight: 14 },
  salonName: { fontSize: 22, color: "#FFF" },
  welcomeText: { fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 2 },
  salonAvatar: { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  salonInitial: { fontSize: 20, color: "#FFF" },
  notifBtn: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },

  statsRow: { flexDirection: "row-reverse", paddingHorizontal: 20, gap: 10, marginTop: -1, marginBottom: 24 },
  statCard: {
    flex: 1, padding: 14, alignItems: "center", gap: 6,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  statIconCircle: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  statValue: { fontSize: 16 },
  statLabel: { fontSize: 10, textAlign: "center" },

  section: { paddingHorizontal: 20 },
  sectionTitle: { fontSize: 18, textAlign: "right", marginBottom: 14 },

  emptyCard: {
    padding: 40, alignItems: "center", gap: 12,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  emptyText: { fontSize: 14 },

  bookingCard: {
    marginBottom: 14, overflow: "hidden",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  bookingHeader: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "flex-start", padding: 16 },
  bookingCustomer: { flexDirection: "row-reverse", alignItems: "center", gap: 10 },
  customerAvatar: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center" },
  customerInitial: { fontSize: 15 },
  customerName: { fontSize: 16 },
  bookingBadges: { flexDirection: "column", alignItems: "flex-start", gap: 6 },
  visitBadge: { flexDirection: "row-reverse", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 4 },
  visitBadgeText: { fontSize: 10 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4 },
  statusBadgeText: { fontSize: 10 },

  bookingDetails: { flexDirection: "row-reverse", justifyContent: "space-around", paddingVertical: 12, borderTopWidth: 1, marginHorizontal: 16 },
  detailItem: { flexDirection: "row-reverse", alignItems: "center", gap: 5 },
  detailValue: { fontSize: 12 },

  actionRow: { flexDirection: "row-reverse", gap: 10, paddingHorizontal: 16, paddingVertical: 12, borderTopWidth: 1 },
  approveBtn: { flex: 1, alignItems: "center", paddingVertical: 10 },
  approveBtnText: { color: "#FFF", fontSize: 13 },
  rejectBtn: { flex: 1, alignItems: "center", paddingVertical: 10, borderWidth: 1 },
  rejectBtnText: { fontSize: 13 },
});
