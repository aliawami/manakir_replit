import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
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
import { salons, TRAVEL_FEE } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function SlotBuilderScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const {
    cart, removeFromCart, updateSlotSpecialist, updateSlotLabel,
    cartTotal, cartDuration, setHomeVisit,
  } = useBookings();
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const salon = salons.find((s) => s.id === cart.salonId);
  const showPersonLabel = cart.slots.length > 1;
  const totalWithFee = cartTotal + (cart.isHomeVisit ? TRAVEL_FEE : 0);

  const formatDuration = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return `${m} دقيقة`;
    if (m === 0) return `${h === 1 ? "ساعة" : h === 2 ? "ساعتين" : `${h} ساعات`}`;
    return `${h === 1 ? "ساعة" : h === 2 ? "ساعتين" : `${h} ساعات`} و ${m} دقيقة`;
  };

  const handleRemove = (slotId: string) => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert("حذف الخدمة", "هل تريدين حذف هذه الخدمة؟", [
      { text: "لا", style: "cancel" },
      {
        text: "نعم",
        style: "destructive",
        onPress: () => {
          removeFromCart(slotId);
          if (cart.slots.length <= 1) router.back();
        },
      },
    ]);
  };

  if (!salon || cart.slots.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPadding }]}>
        <View style={styles.emptyState}>
          <Feather name="shopping-bag" size={48} color={colors.mutedForeground} />
          <Text style={[styles.emptyText, { color: colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
            لا توجد خدمات مضافة
          </Text>
          <Pressable onPress={() => router.back()}>
            <Text style={[styles.emptyLink, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
              العودة للصالون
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
            تفاصيل الحجز
          </Text>
          <Pressable onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: colors.card, borderRadius: colors.radius - 4 }]}>
            <Feather name="arrow-right" size={20} color={colors.foreground} />
          </Pressable>
        </View>

        <View style={styles.slotsList}>
          {cart.slots.map((slot, index) => {
            const specialist = slot.specialist;
            const availableSpecialists = salon.specialists.filter(
              (sp) => slot.service.specialistIds.includes(sp.id)
            );

            return (
              <View
                key={slot.id}
                style={[styles.slotCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}
              >
                <View style={styles.slotHeader}>
                  <Pressable onPress={() => handleRemove(slot.id)}>
                    <Feather name="trash-2" size={16} color={colors.destructive} />
                  </Pressable>
                  <View style={styles.slotHeaderRight}>
                    <View style={[styles.slotNumber, { backgroundColor: colors.primary, borderRadius: 12 }]}>
                      <Text style={[styles.slotNumberText, { fontFamily: "Tajawal_700Bold" }]}>
                        #{index + 1}
                      </Text>
                    </View>
                    <Text style={[styles.slotServiceName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
                      {slot.service.nameAr}
                    </Text>
                  </View>
                </View>

                {showPersonLabel && (
                  <View
                    style={[
                      styles.personField,
                      { backgroundColor: colors.secondary, borderRadius: colors.radius - 6 },
                    ]}
                  >
                    <TextInput
                      value={slot.personLabel}
                      onChangeText={(text) => updateSlotLabel(slot.id, text)}
                      placeholder="لمن هذه الخدمة؟"
                      placeholderTextColor={colors.mutedForeground}
                      style={[styles.personInput, { color: colors.foreground, fontFamily: "Tajawal_400Regular" }]}
                    />
                    <Feather name="user" size={14} color={colors.mutedForeground} />
                  </View>
                )}

                <View style={styles.specialistRow}>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.specialistOptions}>
                    <Pressable
                      onPress={() => updateSlotSpecialist(slot.id, null)}
                      style={[
                        styles.specialistOption,
                        {
                          backgroundColor: !specialist ? colors.primary + "15" : colors.secondary,
                          borderColor: !specialist ? colors.primary : "transparent",
                          borderRadius: colors.radius - 6,
                        },
                      ]}
                    >
                      <Text style={[styles.specialistOptionText, { color: !specialist ? colors.primary : colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
                        أي مختصة متاحة
                      </Text>
                    </Pressable>
                    {availableSpecialists.map((sp) => (
                      <Pressable
                        key={sp.id}
                        onPress={() => {
                          updateSlotSpecialist(slot.id, sp);
                          if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        }}
                        style={[
                          styles.specialistOption,
                          {
                            backgroundColor: specialist?.id === sp.id ? colors.primary + "15" : colors.secondary,
                            borderColor: specialist?.id === sp.id ? colors.primary : "transparent",
                            borderRadius: colors.radius - 6,
                          },
                        ]}
                      >
                        <View style={[styles.miniAvatar, { backgroundColor: specialist?.id === sp.id ? colors.primary : colors.roseGoldLight }]}>
                          <Text style={[styles.miniAvatarText, { color: "#FFF", fontFamily: "Tajawal_700Bold" }]}>
                            {sp.initial}
                          </Text>
                        </View>
                        <Text style={[styles.specialistOptionText, { color: specialist?.id === sp.id ? colors.primary : colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
                          {sp.nameAr}
                        </Text>
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>

                <View style={styles.slotFooter}>
                  <Text style={[styles.slotPrice, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
                    {slot.service.price} ر.س
                  </Text>
                  <View style={styles.slotDuration}>
                    <Text style={[styles.slotDurationText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                      {slot.service.durationAr}
                    </Text>
                    <Feather name="clock" size={12} color={colors.mutedForeground} />
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        <Pressable
          onPress={() => router.back()}
          style={[styles.addMoreBtn, { borderColor: colors.primary, borderRadius: colors.radius }]}
        >
          <Text style={[styles.addMoreText, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
            + أضيفي خدمة أخرى
          </Text>
        </Pressable>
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
          onPress={() => router.push("/time-selection")}
          style={({ pressed }) => [{ flex: 1, opacity: pressed ? 0.9 : 1 }]}
        >
          <LinearGradient
            colors={[colors.primary, colors.roseGoldDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.chooseTimeBtn, { borderRadius: colors.radius }]}
          >
            <Feather name="arrow-left" size={18} color="#FFF" />
            <Text style={[styles.chooseTimeBtnText, { fontFamily: "Tajawal_700Bold" }]}>
              اختاري الوقت
            </Text>
          </LinearGradient>
        </Pressable>
        <View style={styles.summaryInfo}>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              المدة: {formatDuration(cartDuration)}
            </Text>
          </View>
          {cart.isHomeVisit && (
            <Text style={[styles.feeText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              + رسوم التوصيل {TRAVEL_FEE} ر.س
            </Text>
          )}
          <Text style={[styles.totalPrice, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
            {totalWithFee} ر.س
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  slotsList: {
    paddingHorizontal: 20,
    gap: 14,
  },
  slotCard: {
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  slotHeader: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  slotHeaderRight: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
  },
  slotNumber: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  slotNumberText: {
    color: "#FFF",
    fontSize: 11,
  },
  slotServiceName: {
    fontSize: 16,
  },
  personField: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
    marginBottom: 12,
  },
  personInput: {
    flex: 1,
    fontSize: 13,
    textAlign: "right",
  },
  specialistRow: {
    marginBottom: 12,
  },
  specialistOptions: {
    gap: 8,
  },
  specialistOption: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
    borderWidth: 1.5,
  },
  specialistOptionText: {
    fontSize: 12,
  },
  miniAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  miniAvatarText: {
    fontSize: 11,
  },
  slotFooter: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
    paddingTop: 12,
  },
  slotPrice: {
    fontSize: 16,
  },
  slotDuration: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 4,
  },
  slotDurationText: {
    fontSize: 12,
  },
  addMoreBtn: {
    marginHorizontal: 20,
    marginTop: 16,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1.5,
    borderStyle: "dashed",
  },
  addMoreText: {
    fontSize: 14,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
  },
  emptyLink: {
    fontSize: 14,
    marginTop: 8,
  },
  bottomBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    gap: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 8,
  },
  summaryInfo: {
    alignItems: "flex-end",
    gap: 2,
  },
  summaryRow: {
    flexDirection: "row-reverse",
    gap: 8,
  },
  summaryLabel: {
    fontSize: 12,
  },
  feeText: {
    fontSize: 11,
  },
  totalPrice: {
    fontSize: 18,
  },
  chooseTimeBtn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    gap: 8,
  },
  chooseTimeBtnText: {
    color: "#FFF",
    fontSize: 16,
  },
});
