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
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useProvider } from "@/context/ProviderContext";
import { useColors } from "@/hooks/useColors";

export default function ProviderBookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { bookings, checkInBooking, completeBooking, approveBooking, rejectBooking } = useProvider();
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;
  const [otpInput, setOtpInput] = useState(["", "", "", ""]);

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
            <Text style={[styles.emptyLink, { color: colors.plum, fontFamily: "Tajawal_700Bold" }]}>العودة</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const isScheduled = booking.status === "scheduled";
  const isNewRequest = booking.status === "new_request";
  const isCheckedIn = booking.status === "checked_in";
  const isCompleted = booking.status === "completed";
  const isCancelled = booking.status === "cancelled";

  const statusConfig: Record<string, { label: string; color: string }> = {
    scheduled: { label: "مجدول", color: colors.plum },
    new_request: { label: "طلب جديد", color: "#FF9800" },
    checked_in: { label: "جارية", color: "#2196F3" },
    completed: { label: "مكتمل", color: "#8A8A8A" },
    cancelled: { label: "ملغي", color: colors.destructive },
  };

  const status = statusConfig[booking.status] || statusConfig.scheduled;

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otpInput];
    newOtp[index] = value;
    setOtpInput(newOtp);
  };

  const handleCheckIn = () => {
    const code = otpInput.join("");
    if (code.length < 4) {
      Alert.alert("خطأ", "الرجاء إدخال الرمز كاملاً");
      return;
    }
    const success = checkInBooking(booking.id, code);
    if (success) {
      if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert("تم التحقق", "تم تأكيد حضور العميلة بنجاح");
    } else {
      if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert("خطأ", "الرمز غير صحيح. حاولي مرة أخرى.");
    }
  };

  const handleComplete = () => {
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    completeBooking(booking.id);
    Alert.alert("تم!", "تم إكمال الخدمة بنجاح", [{ text: "حسناً", onPress: () => router.back() }]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: (isScheduled || isNewRequest || isCheckedIn) ? 120 : 40 }}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={[colors.plum, colors.plumLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.headerGradient, { paddingTop: topPadding + 12 }]}
        >
          <View style={styles.headerRow}>
            <View style={{ width: 40 }} />
            <Text style={[styles.headerTitle, { fontFamily: "Tajawal_700Bold" }]}>تفاصيل الحجز</Text>
            <Pressable onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: "rgba(255,255,255,0.15)" }]}>
              <Feather name="arrow-right" size={20} color="#FFF" />
            </Pressable>
          </View>

          <View style={styles.headerCustomer}>
            <View style={[styles.statusBadge, { backgroundColor: status.color + "30", borderRadius: colors.radius - 8 }]}>
              <Text style={[styles.statusText, { color: "#FFF", fontFamily: "Tajawal_700Bold" }]}>{status.label}</Text>
            </View>
            <View style={styles.customerRow}>
              <View style={[styles.customerAvatar, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
                <Text style={[styles.customerInitial, { fontFamily: "Tajawal_700Bold" }]}>
                  {booking.customerNameAr.charAt(0)}
                </Text>
              </View>
              <View style={styles.customerInfo}>
                <Text style={[styles.customerName, { fontFamily: "Tajawal_700Bold" }]}>{booking.customerNameAr}</Text>
                <Text style={[styles.customerRef, { fontFamily: "Tajawal_400Regular" }]}>{booking.referenceNumber}</Text>
              </View>
            </View>
          </View>

          <View style={styles.headerMeta}>
            <View style={styles.metaItem}>
              <Text style={[styles.metaValue, { fontFamily: "Tajawal_500Medium" }]}>{booking.totalPrice} ر.س</Text>
              <Feather name="tag" size={13} color="rgba(255,255,255,0.6)" />
            </View>
            <View style={styles.metaItem}>
              <Text style={[styles.metaValue, { fontFamily: "Tajawal_500Medium" }]}>{booking.isHomeVisit ? "منزلية" : "في الصالون"}</Text>
              <Feather name={booking.isHomeVisit ? "home" : "map-pin"} size={13} color="rgba(255,255,255,0.6)" />
            </View>
            <View style={styles.metaItem}>
              <Text style={[styles.metaValue, { fontFamily: "Tajawal_500Medium" }]}>{booking.startTime}</Text>
              <Feather name="clock" size={13} color="rgba(255,255,255,0.6)" />
            </View>
          </View>
        </LinearGradient>

        <View style={styles.slotsSection}>
          <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            تفاصيل الخدمات
          </Text>
          {booking.slots.map((slot, i) => (
            <View key={i} style={[styles.slotCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
              <View style={styles.slotHeader}>
                <Text style={[styles.slotPrice, { color: colors.plum, fontFamily: "Tajawal_700Bold" }]}>
                  {slot.price} ر.س
                </Text>
                <View style={styles.slotTitleRow}>
                  <View style={[styles.slotNumber, { backgroundColor: colors.plum + "15" }]}>
                    <Text style={[styles.slotNumberText, { color: colors.plum, fontFamily: "Tajawal_700Bold" }]}>
                      {i + 1}
                    </Text>
                  </View>
                  <Text style={[styles.slotService, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
                    {slot.serviceNameAr}
                  </Text>
                </View>
              </View>
              <View style={styles.slotDetails}>
                <View style={styles.slotDetailRow}>
                  <Text style={[styles.slotDetailValue, { color: colors.foreground, fontFamily: "Tajawal_400Regular" }]}>{slot.personLabel}</Text>
                  <Text style={[styles.slotDetailLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>الشخص:</Text>
                </View>
                <View style={styles.slotDetailRow}>
                  <Text style={[styles.slotDetailValue, { color: colors.foreground, fontFamily: "Tajawal_400Regular" }]}>{slot.specialistNameAr}</Text>
                  <Text style={[styles.slotDetailLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>المختصة:</Text>
                </View>
                <View style={styles.slotDetailRow}>
                  <Text style={[styles.slotDetailValue, { color: colors.foreground, fontFamily: "Tajawal_400Regular" }]}>{slot.timeRange}</Text>
                  <Text style={[styles.slotDetailLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>الوقت:</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {isScheduled && (
          <View style={[styles.otpSection, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
            <View style={styles.otpHeader}>
              <Feather name="shield" size={20} color={colors.plum} />
              <Text style={[styles.otpTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
                أدخلي رمز العميلة
              </Text>
            </View>
            <Text style={[styles.otpSubtitle, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              اطلبي الرمز من العميلة عند وصولها
            </Text>
            <View style={styles.otpBoxes}>
              {[0, 1, 2, 3].map((idx) => (
                <TextInput
                  key={idx}
                  value={otpInput[idx]}
                  onChangeText={(v) => handleOtpChange(idx, v)}
                  keyboardType="number-pad"
                  maxLength={1}
                  style={[
                    styles.otpBox,
                    {
                      backgroundColor: colors.secondary,
                      borderColor: otpInput[idx] ? colors.plum : colors.border,
                      borderRadius: colors.radius - 4,
                      color: colors.foreground,
                      fontFamily: "Tajawal_700Bold",
                    },
                  ]}
                />
              ))}
            </View>
            <Pressable
              onPress={handleCheckIn}
              style={({ pressed }) => [
                styles.checkInBtn,
                { backgroundColor: colors.plum, borderRadius: colors.radius - 4, opacity: pressed ? 0.9 : 1 },
              ]}
            >
              <Text style={[styles.checkInBtnText, { fontFamily: "Tajawal_700Bold" }]}>تأكيد الحضور</Text>
            </Pressable>
          </View>
        )}

        {isCheckedIn && (
          <View style={[styles.checkedInBanner, { backgroundColor: "#2196F3" + "10", borderColor: "#2196F3" + "30", borderRadius: colors.radius }]}>
            <Feather name="check-circle" size={18} color="#2196F3" />
            <Text style={[styles.checkedInText, { color: "#2196F3", fontFamily: "Tajawal_500Medium" }]}>
              العميلة وصلت — الخدمة جارية
            </Text>
          </View>
        )}

        <Pressable
          onPress={() => Alert.alert("المحادثة", "ستتوفر ميزة المحادثة قريباً")}
          style={[styles.chatBtn, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius }]}
        >
          <Text style={[styles.chatBtnText, { color: colors.plum, fontFamily: "Tajawal_500Medium" }]}>
            محادثة مع العميلة
          </Text>
          <Feather name="message-circle" size={18} color={colors.plum} />
        </Pressable>
      </ScrollView>

      {(isNewRequest || isCheckedIn) && (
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
          {isNewRequest && (
            <View style={styles.bottomActions}>
              <Pressable
                onPress={() => {
                  Alert.alert("رفض", "هل تريدين رفض الحجز؟", [
                    { text: "لا", style: "cancel" },
                    { text: "نعم", style: "destructive", onPress: () => { rejectBooking(booking.id); router.back(); } },
                  ]);
                }}
                style={[styles.rejectActionBtn, { borderColor: colors.destructive, borderRadius: colors.radius }]}
              >
                <Text style={[styles.rejectActionText, { color: colors.destructive, fontFamily: "Tajawal_700Bold" }]}>رفض</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  approveBooking(booking.id);
                  if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                }}
                style={({ pressed }) => [{ flex: 1, opacity: pressed ? 0.9 : 1 }]}
              >
                <LinearGradient
                  colors={[colors.plum, colors.plumLight]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.approveActionBtn, { borderRadius: colors.radius }]}
                >
                  <Text style={[styles.approveActionText, { fontFamily: "Tajawal_700Bold" }]}>قبول الحجز</Text>
                </LinearGradient>
              </Pressable>
            </View>
          )}
          {isCheckedIn && (
            <Pressable
              onPress={handleComplete}
              style={({ pressed }) => [{ flex: 1, opacity: pressed ? 0.9 : 1 }]}
            >
              <LinearGradient
                colors={["#4CAF50", "#388E3C"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.completeBtn, { borderRadius: colors.radius }]}
              >
                <Text style={[styles.completeBtnText, { fontFamily: "Tajawal_700Bold" }]}>إكمال الخدمة</Text>
                <Feather name="check-circle" size={20} color="#FFF" />
              </LinearGradient>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  emptyState: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  emptyText: { fontSize: 16 },
  emptyLink: { fontSize: 14, marginTop: 8 },

  headerGradient: { paddingHorizontal: 20, paddingBottom: 24 },
  headerRow: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", marginBottom: 20 },
  headerTitle: { fontSize: 20, color: "#FFF" },
  backBtn: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },

  headerCustomer: { alignItems: "flex-end", marginBottom: 16, gap: 10 },
  customerRow: { flexDirection: "row-reverse", alignItems: "center", gap: 12 },
  customerAvatar: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  customerInitial: { fontSize: 18, color: "#FFF" },
  customerInfo: { alignItems: "flex-end", gap: 2 },
  customerName: { fontSize: 20, color: "#FFF" },
  customerRef: { fontSize: 12, color: "rgba(255,255,255,0.6)" },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, alignSelf: "flex-end" },
  statusText: { fontSize: 11 },

  headerMeta: { flexDirection: "row-reverse", justifyContent: "space-around" },
  metaItem: { flexDirection: "row-reverse", alignItems: "center", gap: 5 },
  metaValue: { fontSize: 12, color: "rgba(255,255,255,0.85)" },

  slotsSection: { padding: 20 },
  sectionTitle: { fontSize: 16, textAlign: "right", marginBottom: 14 },
  slotCard: {
    marginBottom: 12, padding: 16,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  slotHeader: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  slotTitleRow: { flexDirection: "row-reverse", alignItems: "center", gap: 8 },
  slotNumber: { width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  slotNumberText: { fontSize: 12 },
  slotService: { fontSize: 15 },
  slotPrice: { fontSize: 15 },
  slotDetails: { gap: 8 },
  slotDetailRow: { flexDirection: "row-reverse", gap: 8 },
  slotDetailLabel: { fontSize: 12, width: 55, textAlign: "right" },
  slotDetailValue: { fontSize: 12 },

  otpSection: {
    marginHorizontal: 20, padding: 20, marginBottom: 16, alignItems: "center", gap: 12,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  otpHeader: { flexDirection: "row-reverse", alignItems: "center", gap: 8 },
  otpTitle: { fontSize: 16 },
  otpSubtitle: { fontSize: 12 },
  otpBoxes: { flexDirection: "row", gap: 12, marginVertical: 8 },
  otpBox: {
    width: 52, height: 56, borderWidth: 2, fontSize: 24, textAlign: "center",
  },
  checkInBtn: { width: "100%", alignItems: "center", paddingVertical: 14 },
  checkInBtnText: { color: "#FFF", fontSize: 15 },

  checkedInBanner: {
    marginHorizontal: 20, marginBottom: 16, paddingHorizontal: 16, paddingVertical: 14,
    flexDirection: "row-reverse", alignItems: "center", gap: 10, borderWidth: 1,
  },
  checkedInText: { fontSize: 14 },

  chatBtn: {
    marginHorizontal: 20, marginBottom: 16, paddingVertical: 14,
    flexDirection: "row-reverse", alignItems: "center", justifyContent: "center", gap: 8, borderWidth: 1,
  },
  chatBtnText: { fontSize: 14 },

  bottomBar: {
    position: "absolute", left: 0, right: 0, bottom: 0,
    paddingHorizontal: 20, paddingTop: 12, borderTopWidth: 1,
    shadowColor: "#000", shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 8,
  },
  bottomActions: { flexDirection: "row-reverse", gap: 12 },
  approveActionBtn: { alignItems: "center", paddingVertical: 16 },
  approveActionText: { color: "#FFF", fontSize: 16 },
  rejectActionBtn: { flex: 0.4, alignItems: "center", paddingVertical: 16, borderWidth: 1 },
  rejectActionText: { fontSize: 16 },
  completeBtn: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "center", paddingVertical: 16, gap: 8 },
  completeBtnText: { color: "#FFF", fontSize: 16 },
});
