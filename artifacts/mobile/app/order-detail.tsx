import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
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

import { useBookings, type CompletedBooking } from "@/context/BookingsContext";
import { useColors } from "@/hooks/useColors";

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { bookings, cancelBooking } = useBookings();
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPadding }]}>
        <View style={styles.emptyState}>
          <Feather name="file-text" size={48} color={colors.mutedForeground} />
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

  const statusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
    upcoming: { label: "مجدول", color: colors.accent, bgColor: colors.accent + "15" },
    completed: { label: "مكتمل", color: "#8A8A8A", bgColor: "#8A8A8A15" },
    cancelled: { label: "ملغي", color: colors.destructive, bgColor: colors.destructive + "15" },
  };

  const status = statusConfig[booking.status];
  const isScheduled = booking.status === "upcoming";
  const isCompleted = booking.status === "completed";

  const handleCancel = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert("إلغاء الحجز", "هل تريدين إلغاء هذا الحجز؟", [
      { text: "لا", style: "cancel" },
      {
        text: "نعم، إلغاء",
        style: "destructive",
        onPress: () => {
          cancelBooking(booking.id);
          router.back();
        },
      },
    ]);
  };

  const handleRate = () => {
    router.push({ pathname: "/rating", params: { bookingId: booking.id } });
  };

  const handleComplaint = () => {
    router.push({ pathname: "/complaint", params: { bookingId: booking.id } });
  };

  const handleChat = () => {
    router.push({ pathname: "/booking-chat", params: { bookingId: booking.id } });
  };

  const otpDigits = booking.otpCode?.split("") || ["0", "0", "0", "0"];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: isScheduled || isCompleted ? 120 : 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { paddingTop: topPadding + 12 }]}>
          <View style={{ width: 40 }} />
          <Text style={[styles.headerTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            تفاصيل الحجز
          </Text>
          <Pressable onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: colors.card, borderRadius: colors.radius - 4 }]}>
            <Feather name="arrow-right" size={20} color={colors.foreground} />
          </Pressable>
        </View>

        <View style={styles.statusSection}>
          <View style={[styles.statusBadge, { backgroundColor: status.bgColor, borderRadius: colors.radius }]}>
            <Text style={[styles.statusText, { color: status.color, fontFamily: "Tajawal_700Bold" }]}>
              {status.label}
            </Text>
          </View>
          <Text style={[styles.refNumber, { color: colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
            {booking.referenceNumber}
          </Text>
        </View>

        <View style={[styles.infoCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <View style={styles.infoRow}>
            <Text style={[styles.infoValue, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
              {booking.salonNameAr}
            </Text>
            <Feather name="scissors" size={15} color={colors.primary} />
          </View>
          <View style={[styles.infoDivider, { backgroundColor: colors.border }]} />
          <View style={styles.infoRow}>
            <Text style={[styles.infoValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {booking.salonAddressAr}
            </Text>
            <Feather name="map-pin" size={15} color={colors.mutedForeground} />
          </View>
          <View style={[styles.infoDivider, { backgroundColor: colors.border }]} />
          <View style={styles.infoRow}>
            <Text style={[styles.infoValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {booking.date} · {booking.time} — {booking.endTime}
            </Text>
            <Feather name="calendar" size={15} color={colors.mutedForeground} />
          </View>
          <View style={[styles.infoDivider, { backgroundColor: colors.border }]} />
          <View style={styles.infoRow}>
            <View style={[
              styles.visitTypeMini,
              { backgroundColor: booking.isHomeVisit ? colors.primary + "15" : colors.accent + "15", borderRadius: colors.radius - 8 }
            ]}>
              <Feather name={booking.isHomeVisit ? "home" : "scissors"} size={12} color={booking.isHomeVisit ? colors.primary : colors.accent} />
              <Text style={[styles.visitTypeText, { color: booking.isHomeVisit ? colors.primary : colors.accent, fontFamily: "Tajawal_500Medium" }]}>
                {booking.isHomeVisit ? "خدمة منزلية" : "في الصالون"}
              </Text>
            </View>
            <Feather name="navigation" size={15} color={colors.mutedForeground} />
          </View>
        </View>

        <View style={styles.slotsSection}>
          <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            الخدمات
          </Text>
          {booking.slots.map((slot, index) => (
            <View key={index} style={[styles.slotCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
              <View style={styles.slotHeader}>
                <Text style={[styles.slotPrice, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
                  {slot.price} ر.س
                </Text>
                <View style={styles.slotHeaderRight}>
                  <View style={[styles.slotNum, { backgroundColor: colors.primary, borderRadius: 10 }]}>
                    <Text style={[styles.slotNumText, { fontFamily: "Tajawal_700Bold" }]}>#{index + 1}</Text>
                  </View>
                  {slot.personLabel ? (
                    <Text style={[styles.slotPersonLabel, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
                      {slot.personLabel}
                    </Text>
                  ) : null}
                </View>
              </View>
              <View style={styles.slotDetails}>
                <View style={styles.slotDetailRow}>
                  <Text style={[styles.slotDetailVal, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                    {slot.serviceNameAr}
                  </Text>
                  <Text style={[styles.slotDetailLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                    الخدمة
                  </Text>
                </View>
                <View style={styles.slotDetailRow}>
                  <Text style={[styles.slotDetailVal, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                    {slot.specialistNameAr}
                  </Text>
                  <Text style={[styles.slotDetailLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                    المختصة
                  </Text>
                </View>
                <View style={styles.slotDetailRow}>
                  <Text style={[styles.slotDetailVal, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                    {slot.durationAr}
                  </Text>
                  <Text style={[styles.slotDetailLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                    المدة
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {isScheduled && (
          <View style={[styles.otpSection, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
            <Text style={[styles.otpTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
              رمز التحقق
            </Text>
            <View style={styles.otpDigits}>
              {otpDigits.map((digit, i) => (
                <View key={i} style={[styles.otpBox, { backgroundColor: colors.primary + "10", borderColor: colors.primary, borderRadius: colors.radius - 4 }]}>
                  <Text style={[styles.otpDigit, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
                    {digit}
                  </Text>
                </View>
              ))}
            </View>
            <Text style={[styles.otpInstruction, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              أعطي هذا الرمز للمختصة عند وصولك
            </Text>
          </View>
        )}

        <View style={[styles.priceCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            ملخص السعر
          </Text>
          <View style={styles.priceRow}>
            <Text style={[styles.priceVal, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {booking.servicesTotal} ر.س
            </Text>
            <Text style={[styles.priceLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              الخدمات
            </Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={[styles.priceVal, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {booking.travelFee > 0 ? `${booking.travelFee} ر.س` : "—"}
            </Text>
            <Text style={[styles.priceLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              رسوم التوصيل
            </Text>
          </View>
          <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.totalVal, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
              {booking.totalPrice} ر.س
            </Text>
            <Text style={[styles.totalLabel, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
              الإجمالي
            </Text>
          </View>
        </View>
      </ScrollView>

      {isScheduled && (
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
            onPress={handleCancel}
            style={({ pressed }) => [
              styles.cancelBtn,
              { borderColor: colors.destructive, borderRadius: 9999, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Feather name="x-circle" size={16} color={colors.destructive} />
            <Text style={[styles.cancelBtnText, { color: colors.destructive, fontFamily: "Tajawal_700Bold" }]}>
              إلغاء الحجز
            </Text>
          </Pressable>
          <Pressable
            onPress={handleChat}
            style={({ pressed }) => [
              styles.chatBtn,
              { backgroundColor: colors.primary, borderRadius: 9999, opacity: pressed ? 0.9 : 1 },
            ]}
          >
            <Feather name="message-circle" size={16} color="#FFF" />
            <Text style={[styles.chatBtnText, { fontFamily: "Tajawal_700Bold" }]}>
              محادثة
            </Text>
          </Pressable>
        </View>
      )}

      {isCompleted && (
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
            onPress={handleComplaint}
            style={({ pressed }) => [
              styles.complaintBtn,
              { borderColor: colors.mutedForeground, borderRadius: 9999, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Text style={[styles.complaintBtnText, { color: colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
              تقديم شكوى
            </Text>
          </Pressable>
          <Pressable
            onPress={handleRate}
            style={({ pressed }) => [
              styles.rateBtn,
              { backgroundColor: colors.primary, borderRadius: 9999, opacity: pressed ? 0.9 : 1 },
            ]}
          >
            <Feather name="star" size={16} color="#FFF" />
            <Text style={[styles.rateBtnText, { fontFamily: "Tajawal_700Bold" }]}>
              تقييم
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 20, marginBottom: 16,
  },
  headerTitle: { fontSize: 20 },
  backBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  emptyState: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  emptyText: { fontSize: 16 },
  emptyLink: { fontSize: 14, marginTop: 8 },

  statusSection: { alignItems: "center", marginBottom: 20, gap: 8 },
  statusBadge: { paddingHorizontal: 24, paddingVertical: 8 },
  statusText: { fontSize: 15 },
  refNumber: { fontSize: 13 },

  infoCard: {
    marginHorizontal: 20, padding: 16, marginBottom: 20,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  infoRow: { flexDirection: "row-reverse", alignItems: "center", gap: 10, paddingVertical: 10 },
  infoValue: { fontSize: 14, flex: 1, textAlign: "right" },
  infoDivider: { height: 1 },
  visitTypeMini: { flexDirection: "row-reverse", alignItems: "center", paddingHorizontal: 10, paddingVertical: 4, gap: 5 },
  visitTypeText: { fontSize: 12 },

  slotsSection: { paddingHorizontal: 20, marginBottom: 20 },
  sectionTitle: { fontSize: 16, textAlign: "right", marginBottom: 12 },
  slotCard: {
    padding: 14, marginBottom: 10,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  slotHeader: {
    flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", marginBottom: 10,
  },
  slotHeaderRight: { flexDirection: "row-reverse", alignItems: "center", gap: 8 },
  slotNum: { width: 28, height: 20, alignItems: "center", justifyContent: "center" },
  slotNumText: { color: "#FFF", fontSize: 10 },
  slotPersonLabel: { fontSize: 14 },
  slotPrice: { fontSize: 15 },
  slotDetails: { gap: 8 },
  slotDetailRow: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center" },
  slotDetailLabel: { fontSize: 12 },
  slotDetailVal: { fontSize: 13 },

  otpSection: {
    marginHorizontal: 20, padding: 20, marginBottom: 20, alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  otpTitle: { fontSize: 16, marginBottom: 16 },
  otpDigits: { flexDirection: "row-reverse", gap: 14, marginBottom: 14 },
  otpBox: { width: 56, height: 64, alignItems: "center", justifyContent: "center", borderWidth: 2 },
  otpDigit: { fontSize: 28 },
  otpInstruction: { fontSize: 13, textAlign: "center" },

  priceCard: { marginHorizontal: 20, padding: 16, marginBottom: 20 },
  priceRow: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", paddingVertical: 8 },
  priceLabel: { fontSize: 14 },
  priceVal: { fontSize: 14 },
  totalRow: {
    flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center",
    paddingTop: 12, marginTop: 4, borderTopWidth: 1,
  },
  totalLabel: { fontSize: 16 },
  totalVal: { fontSize: 20 },

  bottomBar: {
    position: "absolute", left: 0, right: 0, bottom: 0,
    flexDirection: "row-reverse", alignItems: "center",
    paddingHorizontal: 20, paddingTop: 12, borderTopWidth: 1, gap: 12,
    shadowColor: "#000", shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 8,
  },
  cancelBtn: {
    flex: 1, flexDirection: "row-reverse", alignItems: "center", justifyContent: "center",
    paddingVertical: 14, borderWidth: 1.5, gap: 8, borderRadius: 9999,
  },
  cancelBtnText: { fontSize: 15 },
  rateBtn: {
    flex: 1, flexDirection: "row-reverse", alignItems: "center", justifyContent: "center",
    paddingVertical: 14, gap: 8, borderRadius: 9999,
  },
  rateBtnText: { color: "#FFF", fontSize: 15 },
  chatBtn: {
    flex: 1, flexDirection: "row-reverse", alignItems: "center", justifyContent: "center",
    paddingVertical: 14, gap: 8, borderRadius: 9999,
  },
  chatBtnText: { color: "#FFF", fontSize: 15 },
  complaintBtn: {
    flex: 1, flexDirection: "row-reverse", alignItems: "center", justifyContent: "center",
    paddingVertical: 14, borderWidth: 1, gap: 8, borderRadius: 9999,
  },
  complaintBtnText: { fontSize: 14 },
});
