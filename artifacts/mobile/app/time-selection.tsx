import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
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

import { useBookings } from "@/context/BookingsContext";
import { salons, timeSlots, upcomingDates, TRAVEL_FEE } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function TimeSelectionScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { cart, cartTotal, cartDuration, confirmBooking } = useBookings();
  const [selectedDateIdx, setSelectedDateIdx] = useState(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const selectedDate = upcomingDates[selectedDateIdx];
  const totalWithFee = cartTotal + (cart.isHomeVisit ? TRAVEL_FEE : 0);

  const hasBookings = useMemo(() => {
    return selectedDateIdx % 2 === 0;
  }, [selectedDateIdx]);

  const formatDuration = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return `${m} دقيقة`;
    if (m === 0) return `${h === 1 ? "ساعة" : h === 2 ? "ساعتين" : `${h} ساعات`}`;
    return `${h === 1 ? "ساعة" : h === 2 ? "ساعتين" : `${h} ساعات`} و ${m} دقيقة`;
  };

  const handleConfirm = () => {
    if (!selectedTime) {
      Alert.alert("تنبيه", "الرجاء اختيار وقت الموعد");
      return;
    }
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    const timeLabel = hasBookings
      ? timeSlots.find((t) => t.time === selectedTime)?.label || selectedTime
      : selectedTime;

    confirmBooking(selectedDate.full, timeLabel);

    Alert.alert(
      "تم الحجز بنجاح!",
      `تم حجزك يوم ${selectedDate.full}\nالساعة ${timeLabel}`,
      [{ text: "حسناً", onPress: () => router.dismissAll() }]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 160 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { paddingTop: topPadding + 12 }]}>
          <View style={{ width: 40 }} />
          <Text style={[styles.headerTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            اختاري الوقت
          </Text>
          <Pressable onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: colors.card, borderRadius: colors.radius - 4 }]}>
            <Feather name="arrow-right" size={20} color={colors.foreground} />
          </Pressable>
        </View>

        <View style={styles.dateSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.datesList}>
            {upcomingDates.map((d, i) => (
              <Pressable
                key={d.iso}
                onPress={() => {
                  setSelectedDateIdx(i);
                  setSelectedTime(null);
                  if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }}
                style={[
                  styles.datePill,
                  {
                    backgroundColor: selectedDateIdx === i ? colors.primary : colors.card,
                    borderColor: selectedDateIdx === i ? colors.primary : colors.border,
                    borderRadius: colors.radius,
                  },
                ]}
              >
                {d.isToday && (
                  <View style={[styles.todayDot, { backgroundColor: selectedDateIdx === i ? "#FFF" : colors.primary }]} />
                )}
                <Text
                  style={[
                    styles.dateDay,
                    {
                      color: selectedDateIdx === i ? "rgba(255,255,255,0.8)" : colors.mutedForeground,
                      fontFamily: "Tajawal_400Regular",
                    },
                  ]}
                >
                  {d.day}
                </Text>
                <Text
                  style={[
                    styles.dateNum,
                    {
                      color: selectedDateIdx === i ? colors.primaryForeground : colors.foreground,
                      fontFamily: "Tajawal_700Bold",
                    },
                  ]}
                >
                  {d.date}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {hasBookings ? (
          <View style={styles.timeGridSection}>
            <Text style={[styles.timeGridNote, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              مدة الحجز: {formatDuration(cartDuration)}
            </Text>
            <View style={styles.timeGrid}>
              {timeSlots.map((slot) => (
                <Pressable
                  key={slot.time}
                  disabled={!slot.available}
                  onPress={() => {
                    setSelectedTime(slot.time);
                    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  style={[
                    styles.timeChip,
                    {
                      backgroundColor: selectedTime === slot.time
                        ? colors.primary
                        : slot.available
                          ? colors.card
                          : colors.secondary,
                      borderColor: selectedTime === slot.time
                        ? colors.primary
                        : slot.available
                          ? colors.roseGold
                          : colors.border,
                      borderRadius: colors.radius - 4,
                      opacity: slot.available ? 1 : 0.5,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.timeChipText,
                      {
                        color: selectedTime === slot.time
                          ? colors.primaryForeground
                          : slot.available
                            ? colors.foreground
                            : colors.mutedForeground,
                        fontFamily: "Tajawal_500Medium",
                        textDecorationLine: slot.available ? "none" : "line-through",
                      },
                    ]}
                  >
                    {slot.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : (
          <View style={styles.freeDay}>
            <View style={[styles.freeDayBanner, { backgroundColor: colors.primary + "10", borderRadius: colors.radius }]}>
              <Feather name="check-circle" size={20} color={colors.primary} />
              <Text style={[styles.freeDayText, { color: colors.primary, fontFamily: "Tajawal_500Medium" }]}>
                اليوم متاح بالكامل — اختاري أي وقت
              </Text>
            </View>

            <Text style={[styles.freeDayLabel, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
              اختاري الوقت المناسب
            </Text>

            <View style={styles.timePickerContainer}>
              {["٩:٠٠ ص", "٩:٣٠ ص", "١٠:٠٠ ص", "١٠:٣٠ ص", "١١:٠٠ ص", "١١:٣٠ ص",
                "١٢:٠٠ م", "١٢:٣٠ م", "١:٠٠ م", "١:٣٠ م", "٢:٠٠ م", "٢:٣٠ م",
                "٣:٠٠ م", "٣:٣٠ م", "٤:٠٠ م", "٤:٣٠ م", "٥:٠٠ م", "٥:٣٠ م",
                "٦:٠٠ م", "٦:٣٠ م", "٧:٠٠ م", "٧:٣٠ م", "٨:٠٠ م", "٨:٣٠ م",
              ].map((label) => (
                <Pressable
                  key={label}
                  onPress={() => {
                    setSelectedTime(label);
                    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  style={[
                    styles.freeTimeChip,
                    {
                      backgroundColor: selectedTime === label ? colors.primary : colors.card,
                      borderColor: selectedTime === label ? colors.primary : colors.roseGold,
                      borderRadius: colors.radius - 4,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.freeTimeText,
                      {
                        color: selectedTime === label ? colors.primaryForeground : colors.foreground,
                        fontFamily: "Tajawal_500Medium",
                      },
                    ]}
                  >
                    {label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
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
          style={({ pressed }) => [{ flex: 1, opacity: pressed ? 0.9 : 1 }]}
        >
          <LinearGradient
            colors={[colors.primary, colors.roseGoldDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.confirmBtn, { borderRadius: colors.radius }]}
          >
            <Text style={[styles.confirmBtnText, { fontFamily: "Tajawal_700Bold" }]}>
              مراجعة الحجز
            </Text>
          </LinearGradient>
        </Pressable>

        <View style={styles.summaryCard}>
          {selectedTime && (
            <Text style={[styles.summaryTime, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {selectedDate.day} · {selectedTime}
            </Text>
          )}
          <Text style={[styles.summaryDuration, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            {formatDuration(cartDuration)}
          </Text>
          <Text style={[styles.summaryTotal, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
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
  dateSection: {
    marginBottom: 24,
  },
  datesList: {
    paddingHorizontal: 20,
    gap: 10,
  },
  datePill: {
    width: 68,
    alignItems: "center",
    paddingVertical: 14,
    borderWidth: 1,
    gap: 4,
  },
  todayDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginBottom: 2,
  },
  dateDay: {
    fontSize: 11,
  },
  dateNum: {
    fontSize: 20,
  },
  timeGridSection: {
    paddingHorizontal: 20,
  },
  timeGridNote: {
    fontSize: 13,
    textAlign: "right",
    marginBottom: 14,
  },
  timeGrid: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    gap: 10,
  },
  timeChip: {
    width: "30%",
    alignItems: "center",
    paddingVertical: 12,
    borderWidth: 1.5,
  },
  timeChipText: {
    fontSize: 14,
  },
  freeDay: {
    paddingHorizontal: 20,
  },
  freeDayBanner: {
    flexDirection: "row-reverse",
    alignItems: "center",
    padding: 14,
    gap: 10,
    marginBottom: 20,
  },
  freeDayText: {
    fontSize: 13,
    flex: 1,
    textAlign: "right",
  },
  freeDayLabel: {
    fontSize: 16,
    textAlign: "right",
    marginBottom: 14,
  },
  timePickerContainer: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    gap: 10,
  },
  freeTimeChip: {
    width: "30%",
    alignItems: "center",
    paddingVertical: 12,
    borderWidth: 1.5,
  },
  freeTimeText: {
    fontSize: 14,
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
  summaryCard: {
    alignItems: "flex-end",
    gap: 2,
  },
  summaryTime: {
    fontSize: 13,
  },
  summaryDuration: {
    fontSize: 11,
  },
  summaryTotal: {
    fontSize: 18,
  },
  confirmBtn: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
  },
  confirmBtnText: {
    color: "#FFF",
    fontSize: 16,
  },
});
