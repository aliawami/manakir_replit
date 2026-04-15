import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useBookings } from "@/context/BookingsContext";
import { salons, TRAVEL_FEE } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function ReviewConfirmScreen() {
  const { date, time } = useLocalSearchParams<{ date: string; time: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { cart, cartTotal, cartDuration, walletBalance, confirmBooking } = useBookings();
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const salon = salons.find((s) => s.id === cart.salonId);
  const travelFee = cart.isHomeVisit ? TRAVEL_FEE : 0;
  const totalPrice = cartTotal + travelFee;
  const walletSufficient = walletBalance >= totalPrice;

  const formatDuration = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return `${m} دقيقة`;
    if (m === 0) return h === 1 ? "ساعة" : h === 2 ? "ساعتين" : `${h} ساعات`;
    return `${h === 1 ? "ساعة" : h === 2 ? "ساعتين" : `${h} ساعات`} و ${m} دقيقة`;
  };

  const handleConfirm = () => {
    if (!walletSufficient) return;
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const booking = confirmBooking(date || "", time || "");
    if (booking) {
      router.replace({
        pathname: "/booking-confirmed",
        params: {
          refNumber: booking.referenceNumber,
          salonName: booking.salonNameAr,
          date: booking.date,
          time: booking.time,
          total: String(booking.totalPrice),
        },
      });
    }
  };

  if (!salon || cart.slots.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPadding }]}>
        <View style={styles.emptyState}>
          <Feather name="shopping-bag" size={48} color={colors.mutedForeground} />
          <Text style={[styles.emptyText, { color: colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
            لا توجد خدمات للمراجعة
          </Text>
          <Pressable onPress={() => router.dismissAll()}>
            <Text style={[styles.emptyLink, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
              العودة للرئيسية
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { paddingTop: topPadding + 12 }]}>
          <View style={{ width: 40 }} />
          <Text style={[styles.headerTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            مراجعة الحجز
          </Text>
          <Pressable onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: colors.card, borderRadius: colors.radius - 4 }]}>
            <Feather name="arrow-right" size={20} color={colors.foreground} />
          </Pressable>
        </View>

        <View style={[styles.salonCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <View style={styles.salonCardHeader}>
            <View style={[
              styles.visitBadge,
              { backgroundColor: cart.isHomeVisit ? colors.primary + "15" : colors.accent + "15", borderRadius: colors.radius - 8 }
            ]}>
              <Feather name={cart.isHomeVisit ? "home" : "scissors"} size={12} color={cart.isHomeVisit ? colors.primary : colors.accent} />
              <Text style={[styles.visitBadgeText, { color: cart.isHomeVisit ? colors.primary : colors.accent, fontFamily: "Tajawal_500Medium" }]}>
                {cart.isHomeVisit ? "خدمة منزلية" : "في الصالون"}
              </Text>
            </View>
            <View style={styles.salonCardInfo}>
              <Text style={[styles.salonName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
                {salon.nameAr}
              </Text>
              <View style={styles.salonAddressRow}>
                <Text style={[styles.salonAddress, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                  {salon.addressAr}
                </Text>
                <Feather name="map-pin" size={12} color={colors.mutedForeground} />
              </View>
            </View>
          </View>

          <View style={[styles.dateTimeRow, { borderTopColor: colors.border }]}>
            <Feather name="calendar" size={15} color={colors.primary} />
            <Text style={[styles.dateTimeText, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {date} · {time}
            </Text>
          </View>
        </View>

        <View style={styles.slotsSection}>
          <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            تفاصيل الخدمات
          </Text>
          {cart.slots.map((slot, index) => (
            <View key={slot.id} style={[styles.slotMiniCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
              <View style={styles.slotMiniHeader}>
                <Text style={[styles.slotPrice, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
                  {slot.service.price} ر.س
                </Text>
                <View style={styles.slotMiniHeaderRight}>
                  <View style={[styles.slotNum, { backgroundColor: colors.primary, borderRadius: 10 }]}>
                    <Text style={[styles.slotNumText, { fontFamily: "Tajawal_700Bold" }]}>#{index + 1}</Text>
                  </View>
                  {slot.personLabel ? (
                    <Text style={[styles.slotPerson, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
                      {slot.personLabel}
                    </Text>
                  ) : null}
                </View>
              </View>

              <View style={styles.slotMiniDetails}>
                <View style={styles.slotDetailRow}>
                  <Text style={[styles.slotDetailValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                    {slot.service.nameAr}
                  </Text>
                  <Feather name="scissors" size={12} color={colors.mutedForeground} />
                </View>
                <View style={styles.slotDetailRow}>
                  <Text style={[styles.slotDetailValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                    {slot.specialist?.nameAr || "أي مختصة"}
                  </Text>
                  <Feather name="user" size={12} color={colors.mutedForeground} />
                </View>
                <View style={styles.slotDetailRow}>
                  <Text style={[styles.slotDetailValue, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                    {slot.service.durationAr}
                  </Text>
                  <Feather name="clock" size={12} color={colors.mutedForeground} />
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={[styles.priceSection, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            ملخص السعر
          </Text>

          <View style={styles.priceRow}>
            <Text style={[styles.priceValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {cartTotal} ر.س
            </Text>
            <Text style={[styles.priceLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              الخدمات
            </Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={[styles.priceValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {cart.isHomeVisit ? `${TRAVEL_FEE} ر.س` : "—"}
            </Text>
            <Text style={[styles.priceLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              رسوم التوصيل
            </Text>
          </View>

          <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.totalValue, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
              {totalPrice} ر.س
            </Text>
            <Text style={[styles.totalLabel, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
              الإجمالي
            </Text>
          </View>
        </View>

        <View style={[styles.walletSection, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <View style={styles.walletRow}>
            {walletSufficient ? (
              <View style={[styles.walletCheck, { backgroundColor: "#4CAF50" + "20" }]}>
                <Feather name="check" size={14} color="#4CAF50" />
              </View>
            ) : (
              <View style={[styles.walletCheck, { backgroundColor: colors.destructive + "20" }]}>
                <Feather name="x" size={14} color={colors.destructive} />
              </View>
            )}
            <View style={styles.walletInfo}>
              <Text style={[styles.walletLabel, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                رصيد المحفظة
              </Text>
              <Text style={[styles.walletAmount, { color: walletSufficient ? "#4CAF50" : colors.destructive, fontFamily: "Tajawal_700Bold" }]}>
                {walletBalance} ر.س
              </Text>
            </View>
          </View>
          {!walletSufficient && (
            <Pressable
              onPress={() => router.push("/(tabs)/wallet")}
              style={[styles.topUpLink, { backgroundColor: colors.primary + "12", borderRadius: colors.radius - 6 }]}
            >
              <Feather name="plus-circle" size={14} color={colors.primary} />
              <Text style={[styles.topUpText, { color: colors.primary, fontFamily: "Tajawal_500Medium" }]}>
                اشحني المحفظة
              </Text>
            </Pressable>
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
          onPress={handleConfirm}
          disabled={!walletSufficient}
          style={({ pressed }) => [{ flex: 1, opacity: pressed && walletSufficient ? 0.9 : 1 }]}
        >
          <LinearGradient
            colors={walletSufficient ? [colors.primary, colors.roseGoldDark] : [colors.mutedForeground, colors.mutedForeground]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.confirmBtn, { borderRadius: colors.radius }]}
          >
            <Text style={[styles.confirmBtnText, { fontFamily: "Tajawal_700Bold" }]}>
              تأكيد الحجز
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

  salonCard: {
    marginHorizontal: 20, padding: 16, marginBottom: 20,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  salonCardHeader: { gap: 10, marginBottom: 14 },
  salonCardInfo: { gap: 4 },
  salonName: { fontSize: 18, textAlign: "right" },
  salonAddressRow: { flexDirection: "row-reverse", alignItems: "center", gap: 5 },
  salonAddress: { fontSize: 13 },
  visitBadge: {
    flexDirection: "row-reverse", alignItems: "center", alignSelf: "flex-end",
    paddingHorizontal: 10, paddingVertical: 5, gap: 5,
  },
  visitBadgeText: { fontSize: 12 },
  dateTimeRow: {
    flexDirection: "row-reverse", alignItems: "center", gap: 8,
    paddingTop: 14, borderTopWidth: 1,
  },
  dateTimeText: { fontSize: 14 },

  slotsSection: { paddingHorizontal: 20, marginBottom: 20 },
  sectionTitle: { fontSize: 16, textAlign: "right", marginBottom: 12 },
  slotMiniCard: {
    padding: 14, marginBottom: 10,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  slotMiniHeader: {
    flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", marginBottom: 10,
  },
  slotMiniHeaderRight: { flexDirection: "row-reverse", alignItems: "center", gap: 8 },
  slotNum: { width: 28, height: 20, alignItems: "center", justifyContent: "center" },
  slotNumText: { color: "#FFF", fontSize: 10 },
  slotPerson: { fontSize: 14 },
  slotPrice: { fontSize: 15 },
  slotMiniDetails: { gap: 6 },
  slotDetailRow: { flexDirection: "row-reverse", alignItems: "center", gap: 6 },
  slotDetailValue: { fontSize: 13 },

  priceSection: { marginHorizontal: 20, padding: 16, marginBottom: 16 },
  priceRow: {
    flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center",
    paddingVertical: 8,
  },
  priceLabel: { fontSize: 14 },
  priceValue: { fontSize: 14 },
  totalRow: {
    flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center",
    paddingTop: 12, marginTop: 4, borderTopWidth: 1,
  },
  totalLabel: { fontSize: 16 },
  totalValue: { fontSize: 20 },

  walletSection: { marginHorizontal: 20, padding: 16, marginBottom: 20, gap: 12 },
  walletRow: { flexDirection: "row-reverse", alignItems: "center", gap: 12 },
  walletInfo: { alignItems: "flex-end", gap: 2 },
  walletLabel: { fontSize: 13 },
  walletAmount: { fontSize: 16 },
  walletCheck: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  topUpLink: {
    flexDirection: "row-reverse", alignItems: "center", justifyContent: "center",
    paddingVertical: 10, gap: 6,
  },
  topUpText: { fontSize: 13 },

  bottomBar: {
    position: "absolute", left: 0, right: 0, bottom: 0,
    paddingHorizontal: 20, paddingTop: 12, borderTopWidth: 1,
    shadowColor: "#000", shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 8,
  },
  confirmBtn: { alignItems: "center", justifyContent: "center", paddingVertical: 16 },
  confirmBtnText: { color: "#FFF", fontSize: 17 },
});
