import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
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

import { useProvider, type ProviderSpecialist } from "@/context/ProviderContext";
import { useColors } from "@/hooks/useColors";

const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

function SpecialistDetailModal({
  specialist,
  colors,
  onClose,
}: {
  specialist: ProviderSpecialist;
  colors: any;
  onClose: () => void;
}) {
  return (
    <View style={[styles.detailOverlay, { backgroundColor: "rgba(0,0,0,0.5)" }]}>
      <View style={[styles.detailSheet, { backgroundColor: colors.background, borderTopLeftRadius: colors.radius + 4, borderTopRightRadius: colors.radius + 4 }]}>
        <View style={styles.detailHeader}>
          <Pressable onPress={onClose} style={[styles.closeBtn, { backgroundColor: colors.card }]}>
            <Feather name="x" size={18} color={colors.foreground} />
          </Pressable>
          <View style={styles.detailTitleRow}>
            <View style={[styles.detailAvatar, { backgroundColor: colors.roseGoldLight }]}>
              <Text style={[styles.detailInitial, { color: colors.primaryForeground, fontFamily: "Tajawal_700Bold" }]}>
                {specialist.initial}
              </Text>
            </View>
            <Text style={[styles.detailName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
              {specialist.nameAr}
            </Text>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
          <Text style={[styles.detailSectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            الخدمات المسندة
          </Text>
          <View style={styles.servicesWrap}>
            {specialist.services.map((s) => (
              <View key={s} style={[styles.serviceChip, { backgroundColor: colors.plum + "12", borderRadius: colors.radius - 8 }]}>
                <Text style={[styles.serviceChipText, { color: colors.plum, fontFamily: "Tajawal_500Medium" }]}>{s}</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.detailSectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            ساعات العمل
          </Text>
          {DAYS.map((day) => {
            const hours = specialist.workingHours[day];
            return (
              <View key={day} style={[styles.dayRow, { borderBottomColor: colors.border }]}>
                {hours?.off ? (
                  <Text style={[styles.dayOff, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>إجازة</Text>
                ) : (
                  <Text style={[styles.dayHours, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                    {hours?.from} — {hours?.to}
                  </Text>
                )}
                <Text style={[styles.dayName, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>{day}</Text>
              </View>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}

export default function SpecialistsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { specialists, toggleSpecialist } = useProvider();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const selectedSpecialist = specialists.find((s) => s.id === selectedId);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ paddingTop: topPadding + 16, paddingBottom: isWeb ? 84 + 34 : 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            المختصات
          </Text>
        </View>

        <View style={styles.list}>
          {specialists.map((sp) => (
            <Pressable
              key={sp.id}
              onPress={() => setSelectedId(sp.id)}
              style={({ pressed }) => [
                styles.specialistCard,
                { backgroundColor: colors.card, borderRadius: colors.radius, opacity: pressed ? 0.95 : 1 },
              ]}
            >
              <View style={styles.cardLeft}>
                <Switch
                  value={sp.active}
                  onValueChange={() => {
                    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    toggleSpecialist(sp.id);
                  }}
                  trackColor={{ false: colors.border, true: colors.plum + "40" }}
                  thumbColor={sp.active ? colors.plum : colors.mutedForeground}
                />
              </View>
              <View style={styles.cardContent}>
                <Text style={[styles.spName, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
                  {sp.nameAr}
                </Text>
                <Text style={[styles.spServices, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                  {sp.servicesCount} خدمات
                </Text>
                <View style={[styles.activeTag, { backgroundColor: sp.active ? "#4CAF50" + "15" : colors.destructive + "15", borderRadius: 6 }]}>
                  <Text style={[styles.activeTagText, { color: sp.active ? "#4CAF50" : colors.destructive, fontFamily: "Tajawal_500Medium" }]}>
                    {sp.active ? "نشطة" : "غير نشطة"}
                  </Text>
                </View>
              </View>
              <View style={[styles.spAvatar, { backgroundColor: sp.active ? colors.roseGoldLight : colors.border }]}>
                <Text style={[styles.spInitial, { color: sp.active ? colors.primaryForeground : colors.mutedForeground, fontFamily: "Tajawal_700Bold" }]}>
                  {sp.initial}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <Pressable
        onPress={() => Alert.alert("إضافة مختصة", "ستتوفر هذه الميزة قريباً")}
        style={[styles.fab, { backgroundColor: colors.plum, bottom: isWeb ? 84 + 20 : insets.bottom + 70 }]}
      >
        <Feather name="plus" size={24} color="#FFF" />
        <Text style={[styles.fabText, { fontFamily: "Tajawal_700Bold" }]}>أضيفي مختصة</Text>
      </Pressable>

      {selectedSpecialist && (
        <SpecialistDetailModal
          specialist={selectedSpecialist}
          colors={colors}
          onClose={() => setSelectedId(null)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, marginBottom: 16 },
  title: { fontSize: 28, textAlign: "right" },
  list: { paddingHorizontal: 20, gap: 12 },

  specialistCard: {
    flexDirection: "row-reverse", alignItems: "center", padding: 16, gap: 14,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  spAvatar: { width: 50, height: 50, borderRadius: 25, alignItems: "center", justifyContent: "center" },
  spInitial: { fontSize: 20 },
  cardContent: { flex: 1, alignItems: "flex-end", gap: 4 },
  spName: { fontSize: 16 },
  spServices: { fontSize: 12 },
  activeTag: { paddingHorizontal: 8, paddingVertical: 2 },
  activeTagText: { fontSize: 10 },
  cardLeft: { alignItems: "center" },

  fab: {
    position: "absolute", left: 20, flexDirection: "row-reverse", alignItems: "center",
    paddingHorizontal: 20, paddingVertical: 14, borderRadius: 28, gap: 8,
    shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 12, elevation: 6,
  },
  fabText: { color: "#FFF", fontSize: 14 },

  detailOverlay: {
    ...StyleSheet.absoluteFillObject, justifyContent: "flex-end", zIndex: 100,
  },
  detailSheet: { maxHeight: "80%", paddingHorizontal: 20, paddingTop: 20 },
  detailHeader: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  detailTitleRow: { flexDirection: "row-reverse", alignItems: "center", gap: 12 },
  detailAvatar: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  detailInitial: { fontSize: 18 },
  detailName: { fontSize: 20 },
  closeBtn: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  detailSectionTitle: { fontSize: 16, textAlign: "right", marginBottom: 12, marginTop: 8 },
  servicesWrap: { flexDirection: "row-reverse", flexWrap: "wrap", gap: 8, marginBottom: 20 },
  serviceChip: { paddingHorizontal: 12, paddingVertical: 6 },
  serviceChipText: { fontSize: 12 },
  dayRow: {
    flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center",
    paddingVertical: 12, borderBottomWidth: 1,
  },
  dayName: { fontSize: 14 },
  dayHours: { fontSize: 13 },
  dayOff: { fontSize: 13 },
});
