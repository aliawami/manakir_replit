import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

export default function BookingConfirmedScreen() {
  const { refNumber, salonName, date, time, total } = useLocalSearchParams<{
    refNumber: string;
    salonName: string;
    date: string;
    time: string;
    total: string;
  }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1,
        damping: 12,
        stiffness: 120,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPadding }]}>
      <View style={styles.content}>
        <Animated.View
          style={[
            styles.checkCircle,
            {
              backgroundColor: colors.primary + "15",
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={[styles.checkInner, { backgroundColor: colors.primary }]}>
            <Feather name="check" size={42} color="#FFF" />
          </View>
        </Animated.View>

        <Animated.View style={[styles.textSection, { opacity: fadeAnim }]}>
          <Text style={[styles.title, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            تم تأكيد حجزك!
          </Text>

          <View style={[styles.refBadge, { backgroundColor: colors.accent + "12", borderRadius: colors.radius - 4 }]}>
            <Text style={[styles.refText, { color: colors.accent, fontFamily: "Tajawal_700Bold" }]}>
              {refNumber}
            </Text>
          </View>

          <View style={[styles.summaryCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                {salonName}
              </Text>
              <Feather name="scissors" size={14} color={colors.mutedForeground} />
            </View>
            <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                {date}
              </Text>
              <Feather name="calendar" size={14} color={colors.mutedForeground} />
            </View>
            <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                {time}
              </Text>
              <Feather name="clock" size={14} color={colors.mutedForeground} />
            </View>
            <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryValue, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
                {total} ر.س
              </Text>
              <Feather name="credit-card" size={14} color={colors.primary} />
            </View>
          </View>
        </Animated.View>

        <Animated.View style={[styles.actionsSection, { opacity: fadeAnim }]}>
          <Pressable
            onPress={() => {
              router.dismissAll();
              setTimeout(() => router.push("/(tabs)/bookings"), 100);
            }}
            style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
          >
            <LinearGradient
              colors={[colors.primary, colors.roseGoldDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.primaryBtn, { borderRadius: colors.radius }]}
            >
              <Feather name="file-text" size={16} color="#FFF" />
              <Text style={[styles.primaryBtnText, { fontFamily: "Tajawal_700Bold" }]}>
                عرض تفاصيل الحجز
              </Text>
            </LinearGradient>
          </Pressable>

          <Pressable
            onPress={() => router.dismissAll()}
            style={({ pressed }) => [
              styles.secondaryBtn,
              { borderColor: colors.primary, borderRadius: colors.radius, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Feather name="home" size={16} color={colors.primary} />
            <Text style={[styles.secondaryBtnText, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
              العودة للرئيسية
            </Text>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 30 },

  checkCircle: {
    width: 120, height: 120, borderRadius: 60,
    alignItems: "center", justifyContent: "center", marginBottom: 28,
  },
  checkInner: {
    width: 80, height: 80, borderRadius: 40,
    alignItems: "center", justifyContent: "center",
  },

  textSection: { alignItems: "center", width: "100%", marginBottom: 32 },
  title: { fontSize: 24, marginBottom: 14 },
  refBadge: { paddingHorizontal: 18, paddingVertical: 8, marginBottom: 24 },
  refText: { fontSize: 15, letterSpacing: 1 },

  summaryCard: {
    width: "100%", padding: 16,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  summaryRow: { flexDirection: "row-reverse", alignItems: "center", gap: 10, paddingVertical: 10 },
  summaryValue: { fontSize: 14, flex: 1, textAlign: "right" },
  summaryDivider: { height: 1 },

  actionsSection: { width: "100%", gap: 12 },
  primaryBtn: {
    flexDirection: "row-reverse", alignItems: "center", justifyContent: "center",
    paddingVertical: 16, gap: 8,
  },
  primaryBtnText: { color: "#FFF", fontSize: 16 },
  secondaryBtn: {
    flexDirection: "row-reverse", alignItems: "center", justifyContent: "center",
    paddingVertical: 14, borderWidth: 1.5, gap: 8,
  },
  secondaryBtnText: { fontSize: 15 },
});
