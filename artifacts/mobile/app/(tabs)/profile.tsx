import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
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
import { useColors } from "@/hooks/useColors";

interface MenuItemProps {
  icon: string;
  label: string;
  onPress: () => void;
  showBadge?: boolean;
}

function MenuItem({ icon, label, onPress, showBadge }: MenuItemProps) {
  const colors = useColors();

  return (
    <Pressable
      onPress={() => {
        if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={({ pressed }) => [
        styles.menuItem,
        {
          backgroundColor: colors.card,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <Feather name="chevron-left" size={18} color={colors.mutedForeground} />
      <View style={styles.menuContent}>
        <Text style={[styles.menuLabel, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
          {label}
        </Text>
        {showBadge && (
          <View style={[styles.badge, { backgroundColor: colors.primary }]}>
            <Text style={styles.badgeText}>1</Text>
          </View>
        )}
      </View>
      <View style={[styles.menuIcon, { backgroundColor: colors.secondary, borderRadius: colors.radius - 6 }]}>
        <Feather name={icon as any} size={18} color={colors.primary} />
      </View>
    </Pressable>
  );
}

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { bookings } = useBookings();
  const isWeb = Platform.OS === "web";

  const topPadding = isWeb ? 67 : insets.top;
  const completedCount = bookings.filter((b) => b.status === "completed").length;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPadding + 16, paddingBottom: isWeb ? 84 + 34 : 100 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          حسابي
        </Text>
      </View>

      <View style={[styles.profileCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        <View style={[styles.avatar, { backgroundColor: colors.roseGoldLight, borderRadius: 36 }]}>
          <Text style={[styles.avatarText, { color: colors.primaryForeground, fontFamily: "Tajawal_700Bold" }]}>
            ن
          </Text>
        </View>
        <Text style={[styles.userName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          نورة احمد
        </Text>
        <Text style={[styles.userEmail, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
          noura@example.com
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
              {completedCount}
            </Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              حجوزات مكتملة
            </Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
              4.8
            </Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              تقييمي
            </Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
              3
            </Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              مفضلات
            </Text>
          </View>
        </View>
      </View>

      <View style={[styles.menuSection, { borderRadius: colors.radius }]}>
        <MenuItem icon="heart" label="المفضلة" onPress={() => {}} />
        <View style={[styles.menuDivider, { backgroundColor: colors.border }]} />
        <MenuItem icon="map-pin" label="العناوين المحفوظة" onPress={() => {}} />
        <View style={[styles.menuDivider, { backgroundColor: colors.border }]} />
        <MenuItem icon="bell" label="الاشعارات" onPress={() => {}} showBadge />
        <View style={[styles.menuDivider, { backgroundColor: colors.border }]} />
        <MenuItem icon="gift" label="العروض والكوبونات" onPress={() => {}} />
      </View>

      <View style={[styles.menuSection, { borderRadius: colors.radius }]}>
        <MenuItem icon="settings" label="الاعدادات" onPress={() => {}} />
        <View style={[styles.menuDivider, { backgroundColor: colors.border }]} />
        <MenuItem icon="help-circle" label="المساعدة والدعم" onPress={() => {}} />
        <View style={[styles.menuDivider, { backgroundColor: colors.border }]} />
        <MenuItem icon="shield" label="الخصوصية والامان" onPress={() => {}} />
      </View>

      <Pressable
        onPress={() => {}}
        style={({ pressed }) => [
          styles.logoutBtn,
          {
            backgroundColor: colors.destructive + "10",
            borderRadius: colors.radius,
            opacity: pressed ? 0.7 : 1,
          },
        ]}
      >
        <Feather name="log-out" size={18} color={colors.destructive} />
        <Text style={[styles.logoutText, { color: colors.destructive, fontFamily: "Tajawal_500Medium" }]}>
          تسجيل الخروج
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    textAlign: "right",
  },
  profileCard: {
    marginHorizontal: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 72,
    height: 72,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 28,
  },
  userName: {
    fontSize: 20,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 13,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-around",
    width: "100%",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontSize: 22,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
  },
  statDivider: {
    width: 1,
    height: 36,
  },
  menuSection: {
    marginHorizontal: 20,
    marginBottom: 16,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
  },
  menuIcon: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  menuContent: {
    flex: 1,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
  },
  menuLabel: {
    fontSize: 14,
  },
  badge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold" as const,
  },
  menuDivider: {
    height: 1,
    marginHorizontal: 16,
  },
  logoutBtn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 20,
    paddingVertical: 14,
    gap: 8,
    marginBottom: 20,
  },
  logoutText: {
    fontSize: 14,
  },
});
