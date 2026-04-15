import { Feather } from "@expo/vector-icons";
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

import { useBookings } from "@/context/BookingsContext";
import { useColors } from "@/hooks/useColors";

interface MenuItemProps {
  icon: string;
  label: string;
  value?: string;
  isDestructive?: boolean;
  onPress: () => void;
}

function MenuItem({ icon, label, value, isDestructive, onPress }: MenuItemProps) {
  const colors = useColors();

  return (
    <Pressable
      onPress={() => {
        if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={({ pressed }) => [
        styles.menuItem,
        { backgroundColor: colors.card, opacity: pressed ? 0.8 : 1 },
      ]}
    >
      <Feather name="chevron-left" size={16} color={colors.mutedForeground} />
      <View style={styles.menuContent}>
        {value && (
          <Text style={[styles.menuValue, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            {value}
          </Text>
        )}
        <Text
          style={[
            styles.menuLabel,
            {
              color: isDestructive ? colors.destructive : colors.foreground,
              fontFamily: "Tajawal_500Medium",
            },
          ]}
        >
          {label}
        </Text>
      </View>
      <View style={[styles.menuIcon, { backgroundColor: isDestructive ? colors.destructive + "12" : colors.secondary, borderRadius: 10 }]}>
        <Feather name={icon as any} size={17} color={isDestructive ? colors.destructive : colors.primary} />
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

  const isVerified = true;

  const handleLogout = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert("تسجيل الخروج", "هل تريدين تسجيل الخروج؟", [
      { text: "لا", style: "cancel" },
      { text: "نعم", style: "destructive", onPress: () => {} },
    ]);
  };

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
        <View style={styles.avatarContainer}>
          <View style={[styles.avatarRing, { borderColor: colors.blush }]}>
            <View style={[styles.avatar, { backgroundColor: colors.roseGoldLight }]}>
              <Text style={[styles.avatarText, { color: colors.primaryForeground, fontFamily: "Tajawal_700Bold" }]}>
                ف
              </Text>
            </View>
          </View>
          <Pressable style={[styles.cameraBtn, { backgroundColor: colors.primary }]}>
            <Feather name="camera" size={13} color="#FFF" />
          </Pressable>
        </View>

        <Text style={[styles.userName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          فاطمة الأحمد
        </Text>
        <Text style={[styles.userPhone, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
          ٠٥٥ ١٢٣ ٤٥٦٧
        </Text>
      </View>

      {isVerified ? (
        <View style={[styles.verificationCard, { backgroundColor: "#4CAF50" + "10", borderColor: "#4CAF50" + "30", borderRadius: colors.radius }]}>
          <Feather name="check-circle" size={18} color="#4CAF50" />
          <Text style={[styles.verificationText, { color: "#4CAF50", fontFamily: "Tajawal_500Medium" }]}>
            تم التحقق عبر أبشر
          </Text>
        </View>
      ) : (
        <Pressable style={[styles.verificationCard, { backgroundColor: "#FF9800" + "10", borderColor: "#FF9800" + "30", borderRadius: colors.radius }]}>
          <View style={styles.verificationContent}>
            <Feather name="chevron-left" size={16} color="#FF9800" />
            <View style={styles.verificationTextBlock}>
              <Text style={[styles.verificationText, { color: "#FF9800", fontFamily: "Tajawal_700Bold" }]}>
                لم يتم التحقق
              </Text>
              <Text style={[styles.verificationSubtext, { color: "#FF9800", fontFamily: "Tajawal_400Regular" }]}>
                وثّقي حسابك عبر أبشر
              </Text>
            </View>
            <Feather name="alert-triangle" size={18} color="#FF9800" />
          </View>
        </Pressable>
      )}

      <View style={[styles.menuSection, { borderRadius: colors.radius }]}>
        <MenuItem icon="map-pin" label="عناويني" onPress={() => Alert.alert("عناويني", "ستتوفر هذه الميزة قريباً")} />
        <View style={[styles.menuDivider, { backgroundColor: colors.border }]} />
        <MenuItem icon="bell" label="إعدادات الإشعارات" onPress={() => Alert.alert("الإشعارات", "ستتوفر هذه الميزة قريباً")} />
        <View style={[styles.menuDivider, { backgroundColor: colors.border }]} />
        <MenuItem icon="globe" label="اللغة" value="العربية" onPress={() => Alert.alert("اللغة", "ستتوفر هذه الميزة قريباً")} />
      </View>

      <Pressable
        onPress={() => {
          if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          router.push("/(provider-tabs)/dashboard");
        }}
        style={({ pressed }) => [
          styles.providerBtn,
          { backgroundColor: colors.plum, borderRadius: 9999, opacity: pressed ? 0.9 : 1 },
        ]}
      >
        <Feather name="briefcase" size={18} color="#FFF" />
        <Text style={[styles.providerBtnText, { fontFamily: "Tajawal_700Bold" }]}>
          الدخول كصالون
        </Text>
        <Feather name="chevron-left" size={18} color="rgba(255,255,255,0.6)" />
      </Pressable>

      <View style={[styles.menuSection, { borderRadius: colors.radius }]}>
        <MenuItem icon="info" label="عن مناكير" onPress={() => Alert.alert("عن مناكير", "تطبيق مناكير — سوق الجمال الأول للنساء في السعودية")} />
        <View style={[styles.menuDivider, { backgroundColor: colors.border }]} />
        <MenuItem icon="file-text" label="سياسة الإلغاء والاسترداد" onPress={() => Alert.alert("السياسة", "يمكنك الإلغاء مجاناً قبل ٢٤ ساعة من الموعد")} />
      </View>

      <View style={[styles.menuSection, { borderRadius: colors.radius }]}>
        <MenuItem icon="log-out" label="تسجيل الخروج" isDestructive onPress={handleLogout} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, marginBottom: 20 },
  title: { fontSize: 28, textAlign: "right" },

  profileCard: {
    marginHorizontal: 20, padding: 24, alignItems: "center", marginBottom: 16,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  avatarContainer: { marginBottom: 14 },
  avatarRing: {
    width: 92, height: 92, borderRadius: 46, borderWidth: 2.5, borderStyle: "dashed",
    alignItems: "center", justifyContent: "center",
  },
  avatar: {
    width: 76, height: 76, borderRadius: 38, alignItems: "center", justifyContent: "center",
  },
  avatarText: { fontSize: 32 },
  cameraBtn: {
    position: "absolute", bottom: -2, right: -2,
    width: 28, height: 28, borderRadius: 14,
    alignItems: "center", justifyContent: "center",
    borderWidth: 2, borderColor: "#FFF",
  },
  userName: { fontSize: 20, marginBottom: 4 },
  userPhone: { fontSize: 14, letterSpacing: 1 },

  verificationCard: {
    marginHorizontal: 20, marginBottom: 20, paddingHorizontal: 16, paddingVertical: 12,
    flexDirection: "row-reverse", alignItems: "center", gap: 10, borderWidth: 1,
  },
  verificationContent: {
    flex: 1, flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between",
  },
  verificationTextBlock: { flex: 1, alignItems: "flex-end", gap: 2, marginHorizontal: 10 },
  verificationText: { fontSize: 14 },
  verificationSubtext: { fontSize: 12 },

  menuSection: { marginHorizontal: 20, marginBottom: 16, overflow: "hidden" },
  menuItem: {
    flexDirection: "row-reverse", alignItems: "center", paddingVertical: 14, paddingHorizontal: 16, gap: 12,
  },
  menuIcon: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  menuContent: {
    flex: 1, flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between",
  },
  menuLabel: { fontSize: 14 },
  menuValue: { fontSize: 13 },
  menuDivider: { height: 1, marginHorizontal: 16 },

  providerBtn: {
    flexDirection: "row-reverse", alignItems: "center", justifyContent: "center",
    marginHorizontal: 20, marginBottom: 16, paddingVertical: 16, gap: 10,
    shadowColor: "#000", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.15, shadowRadius: 8, elevation: 4,
  },
  providerBtnText: { color: "#FFF", fontSize: 15, flex: 1, textAlign: "center" },
});
