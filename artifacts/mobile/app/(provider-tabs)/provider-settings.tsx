import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useProvider } from "@/context/ProviderContext";
import { useColors } from "@/hooks/useColors";

const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

export default function ProviderSettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { settings, services, updateSettings } = useProvider();
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const isManual = settings.bookingMode === "manual";

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPadding + 16, paddingBottom: isWeb ? 84 + 34 : 100 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          الإعدادات
        </Text>
      </View>

      <View style={[styles.section, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          ملف الصالون
        </Text>

        <View style={[styles.infoRow, { borderBottomColor: colors.border }]}>
          <Text style={[styles.infoValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
            {settings.nameAr}
          </Text>
          <Text style={[styles.infoLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            اسم الصالون
          </Text>
        </View>

        <View style={styles.descriptionRow}>
          <Text style={[styles.descriptionText, { color: colors.foreground, fontFamily: "Tajawal_400Regular" }]}>
            {settings.descriptionAr}
          </Text>
          <Text style={[styles.infoLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            الوصف
          </Text>
        </View>

        <Pressable style={[styles.editPhotosBtn, { borderColor: colors.plum, borderRadius: colors.radius - 6 }]}>
          <Text style={[styles.editPhotosBtnText, { color: colors.plum, fontFamily: "Tajawal_500Medium" }]}>
            تعديل الصور
          </Text>
          <Feather name="image" size={16} color={colors.plum} />
        </Pressable>
      </View>

      <View style={[styles.section, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          نوع الحجز
        </Text>

        <View style={styles.toggleRow}>
          <Switch
            value={isManual}
            onValueChange={(val) => {
              if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              updateSettings({ bookingMode: val ? "manual" : "instant" });
            }}
            trackColor={{ false: colors.border, true: colors.plum + "40" }}
            thumbColor={isManual ? colors.plum : colors.mutedForeground}
          />
          <View style={styles.toggleInfo}>
            <Text style={[styles.toggleLabel, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
              {isManual ? "يتطلب موافقة" : "فوري"}
            </Text>
            <Text style={[styles.toggleDesc, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              {isManual ? "الحجوزات تحتاج موافقتك قبل التأكيد" : "يتم تأكيد الحجز تلقائياً"}
            </Text>
          </View>
        </View>
      </View>

      <View style={[styles.section, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          خدمة منزلية
        </Text>

        <View style={styles.toggleRow}>
          <Switch
            value={settings.homeVisitEnabled}
            onValueChange={(val) => {
              if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              updateSettings({ homeVisitEnabled: val });
            }}
            trackColor={{ false: colors.border, true: colors.plum + "40" }}
            thumbColor={settings.homeVisitEnabled ? colors.plum : colors.mutedForeground}
          />
          <Text style={[styles.toggleLabel, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            {settings.homeVisitEnabled ? "مفعّلة" : "معطّلة"}
          </Text>
        </View>

        {settings.homeVisitEnabled && (
          <View style={[styles.addressRow, { backgroundColor: colors.secondary, borderRadius: colors.radius - 6 }]}>
            <Feather name="map-pin" size={14} color={colors.mutedForeground} />
            <Text style={[styles.addressText, { color: colors.foreground, fontFamily: "Tajawal_400Regular" }]}>
              {settings.baseAddress}
            </Text>
          </View>
        )}
      </View>

      <View style={[styles.section, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          ساعات العمل
        </Text>
        {DAYS.map((day) => {
          const hours = settings.workingHours[day];
          return (
            <View key={day} style={[styles.dayRow, { borderBottomColor: colors.border }]}>
              {hours?.off ? (
                <Text style={[styles.dayOff, { color: colors.destructive, fontFamily: "Tajawal_400Regular" }]}>إجازة</Text>
              ) : (
                <Text style={[styles.dayHours, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                  {hours?.from} — {hours?.to}
                </Text>
              )}
              <Text style={[styles.dayName, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>{day}</Text>
            </View>
          );
        })}
      </View>

      <View style={[styles.section, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        <View style={styles.sectionHeader}>
          <Pressable
            onPress={() => Alert.alert("إضافة خدمة", "ستتوفر هذه الميزة قريباً")}
            style={[styles.addServiceBtn, { backgroundColor: colors.plum + "12", borderRadius: colors.radius - 6 }]}
          >
            <Text style={[styles.addServiceText, { color: colors.plum, fontFamily: "Tajawal_700Bold" }]}>+ أضيفي خدمة</Text>
          </Pressable>
          <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            كتالوج الخدمات
          </Text>
        </View>

        {services.map((svc, i) => (
          <View key={svc.id} style={[styles.serviceRow, i < services.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
            <View style={styles.serviceActions}>
              <Pressable
                onPress={() => Alert.alert("حذف", `حذف ${svc.nameAr}?`, [{ text: "لا" }, { text: "نعم" }])}
              >
                <Feather name="trash-2" size={16} color={colors.destructive} />
              </Pressable>
              <Pressable onPress={() => Alert.alert("تعديل", "ستتوفر هذه الميزة قريباً")}>
                <Feather name="edit-2" size={16} color={colors.plum} />
              </Pressable>
            </View>
            <View style={styles.serviceInfo}>
              <Text style={[styles.serviceName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
                {svc.nameAr}
              </Text>
              <View style={styles.serviceMeta}>
                <Text style={[styles.serviceMetaText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                  {svc.categoryAr}
                </Text>
                <Text style={[styles.serviceMetaText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                  ·
                </Text>
                <Text style={[styles.serviceMetaText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                  {svc.durationAr}
                </Text>
                <Text style={[styles.serviceMetaText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                  ·
                </Text>
                <Text style={[styles.servicePrice, { color: colors.plum, fontFamily: "Tajawal_700Bold" }]}>
                  {svc.price} ر.س
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, marginBottom: 16 },
  title: { fontSize: 28, textAlign: "right" },

  section: {
    marginHorizontal: 20, marginBottom: 16, padding: 18,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  sectionHeader: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", marginBottom: 4 },
  sectionTitle: { fontSize: 16, textAlign: "right", marginBottom: 14 },

  infoRow: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", paddingVertical: 12, borderBottomWidth: 1 },
  infoLabel: { fontSize: 13 },
  infoValue: { fontSize: 14 },

  descriptionRow: { paddingVertical: 12, gap: 6 },
  descriptionText: { fontSize: 13, textAlign: "right", lineHeight: 20 },

  editPhotosBtn: {
    flexDirection: "row-reverse", alignItems: "center", justifyContent: "center",
    paddingVertical: 10, gap: 8, borderWidth: 1, marginTop: 8,
  },
  editPhotosBtnText: { fontSize: 13 },

  toggleRow: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", gap: 12 },
  toggleInfo: { flex: 1, alignItems: "flex-end", gap: 2 },
  toggleLabel: { fontSize: 14 },
  toggleDesc: { fontSize: 11 },

  addressRow: { flexDirection: "row-reverse", alignItems: "center", gap: 8, padding: 12, marginTop: 12 },
  addressText: { fontSize: 13 },

  dayRow: {
    flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center",
    paddingVertical: 10, borderBottomWidth: 1,
  },
  dayName: { fontSize: 13 },
  dayHours: { fontSize: 12 },
  dayOff: { fontSize: 12 },

  addServiceBtn: { paddingHorizontal: 12, paddingVertical: 6 },
  addServiceText: { fontSize: 12 },

  serviceRow: {
    flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between",
    paddingVertical: 12,
  },
  serviceInfo: { flex: 1, alignItems: "flex-end", gap: 4 },
  serviceName: { fontSize: 14 },
  serviceMeta: { flexDirection: "row-reverse", alignItems: "center", gap: 6 },
  serviceMetaText: { fontSize: 11 },
  servicePrice: { fontSize: 12 },
  serviceActions: { flexDirection: "row", gap: 16 },
});
