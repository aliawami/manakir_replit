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

import { useBookings } from "@/context/BookingsContext";
import { useColors } from "@/hooks/useColors";

const categories = [
  { key: "quality", label: "جودة الخدمة" },
  { key: "no_show", label: "عدم الحضور" },
  { key: "behavior", label: "سلوك غير لائق" },
  { key: "payment", label: "مشكلة في الدفع" },
  { key: "other", label: "أخرى" },
];

export default function ComplaintScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { bookings } = useBookings();
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const booking = bookings.find((b) => b.id === bookingId);

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleAddPhoto = () => {
    if (photos.length >= 3) {
      Alert.alert("الحد الأقصى", "يمكنك إرفاق ٣ صور كحد أقصى");
      return;
    }
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setPhotos((prev) => [...prev, `photo_${prev.length + 1}`]);
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!selectedCategory) {
      Alert.alert("تنبيه", "الرجاء اختيار نوع الشكوى");
      return;
    }
    if (!description.trim()) {
      Alert.alert("تنبيه", "الرجاء وصف المشكلة");
      return;
    }
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert(
      "تم إرسال الشكوى",
      "سيتم تعيين مشرفة لمراجعة شكواك خلال ٢٤ ساعة",
      [{ text: "حسناً", onPress: () => router.back() }]
    );
  };

  if (!booking) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPadding }]}>
        <View style={styles.emptyState}>
          <Feather name="alert-circle" size={48} color={colors.mutedForeground} />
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

  const selectedCatLabel = categories.find((c) => c.key === selectedCategory)?.label;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.header, { paddingTop: topPadding + 12 }]}>
          <View style={{ width: 40 }} />
          <Text style={[styles.headerTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            تقديم شكوى
          </Text>
          <Pressable onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: colors.card, borderRadius: colors.radius - 4 }]}>
            <Feather name="arrow-right" size={20} color={colors.foreground} />
          </Pressable>
        </View>

        <View style={[styles.bookingCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <View style={styles.bookingRow}>
            <Text style={[styles.bookingValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {booking.referenceNumber}
            </Text>
            <Text style={[styles.bookingLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              رقم الحجز
            </Text>
          </View>
          <View style={[styles.bookingDivider, { backgroundColor: colors.border }]} />
          <View style={styles.bookingRow}>
            <Text style={[styles.bookingValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {booking.salonNameAr}
            </Text>
            <Text style={[styles.bookingLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              الصالون
            </Text>
          </View>
          <View style={[styles.bookingDivider, { backgroundColor: colors.border }]} />
          <View style={styles.bookingRow}>
            <Text style={[styles.bookingValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {booking.date}
            </Text>
            <Text style={[styles.bookingLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              التاريخ
            </Text>
          </View>
        </View>

        <View style={styles.formSection}>
          <Text style={[styles.fieldLabel, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            نوع الشكوى
          </Text>
          <Pressable
            onPress={() => setDropdownOpen((p) => !p)}
            style={[
              styles.dropdown,
              {
                backgroundColor: colors.card,
                borderColor: dropdownOpen ? colors.primary : colors.border,
                borderRadius: colors.radius,
              },
            ]}
          >
            <Feather name={dropdownOpen ? "chevron-up" : "chevron-down"} size={18} color={colors.mutedForeground} />
            <Text
              style={[
                styles.dropdownText,
                {
                  color: selectedCatLabel ? colors.foreground : colors.mutedForeground,
                  fontFamily: "Tajawal_500Medium",
                },
              ]}
            >
              {selectedCatLabel || "اختاري نوع الشكوى"}
            </Text>
          </Pressable>

          {dropdownOpen && (
            <View style={[styles.dropdownMenu, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius }]}>
              {categories.map((cat) => (
                <Pressable
                  key={cat.key}
                  onPress={() => {
                    setSelectedCategory(cat.key);
                    setDropdownOpen(false);
                    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  style={[
                    styles.dropdownItem,
                    selectedCategory === cat.key && { backgroundColor: colors.primary + "10" },
                    { borderBottomColor: colors.border },
                  ]}
                >
                  {selectedCategory === cat.key && <Feather name="check" size={16} color={colors.primary} />}
                  <Text
                    style={[
                      styles.dropdownItemText,
                      {
                        color: selectedCategory === cat.key ? colors.primary : colors.foreground,
                        fontFamily: selectedCategory === cat.key ? "Tajawal_700Bold" : "Tajawal_500Medium",
                      },
                    ]}
                  >
                    {cat.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        <View style={styles.formSection}>
          <Text style={[styles.fieldLabel, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            تفاصيل الشكوى
          </Text>
          <View
            style={[
              styles.textAreaContainer,
              {
                backgroundColor: colors.card,
                borderColor: description ? colors.primary : colors.border,
                borderRadius: colors.radius,
              },
            ]}
          >
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="اشرحي المشكلة بالتفصيل..."
              placeholderTextColor={colors.mutedForeground}
              multiline
              maxLength={500}
              numberOfLines={5}
              style={[styles.textArea, { color: colors.foreground, fontFamily: "Tajawal_400Regular" }]}
            />
          </View>
          <Text style={[styles.charCount, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            {description.length}/500
          </Text>
        </View>

        <View style={styles.formSection}>
          <Text style={[styles.fieldLabel, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            إرفاق صور (اختياري)
          </Text>
          <View style={styles.photosRow}>
            {photos.map((_, i) => (
              <View key={i} style={[styles.photoThumb, { backgroundColor: colors.secondary, borderRadius: colors.radius - 4 }]}>
                <Feather name="image" size={24} color={colors.mutedForeground} />
                <Pressable
                  onPress={() => handleRemovePhoto(i)}
                  style={[styles.photoRemove, { backgroundColor: colors.destructive }]}
                >
                  <Feather name="x" size={12} color="#FFF" />
                </Pressable>
              </View>
            ))}
            {photos.length < 3 && (
              <Pressable
                onPress={handleAddPhoto}
                style={[styles.addPhotoBtn, { borderColor: colors.primary, borderRadius: colors.radius - 4 }]}
              >
                <Feather name="camera" size={20} color={colors.primary} />
                <Text style={[styles.addPhotoText, { color: colors.primary, fontFamily: "Tajawal_500Medium" }]}>
                  أرفقي صورة
                </Text>
              </Pressable>
            )}
          </View>
          <Text style={[styles.photoHint, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            حد أقصى ٣ صور
          </Text>
        </View>

        <View style={[styles.noteCard, { backgroundColor: colors.secondary, borderRadius: colors.radius }]}>
          <View style={styles.noteRow}>
            <Text style={[styles.noteText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              سيتم تعيين مشرفة لمراجعة شكواك خلال ٢٤ ساعة
            </Text>
            <Feather name="info" size={16} color={colors.mutedForeground} />
          </View>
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
          onPress={handleSubmit}
          style={({ pressed }) => [{ flex: 1, opacity: pressed ? 0.9 : 1 }]}
        >
          <LinearGradient
            colors={[colors.primary, colors.roseGoldDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.submitBtn, { borderRadius: 9999 }]}
          >
            <Text style={[styles.submitBtnText, { fontFamily: "Tajawal_700Bold" }]}>
              إرسال الشكوى
            </Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  emptyState: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  emptyText: { fontSize: 16 },
  emptyLink: { fontSize: 14, marginTop: 8 },

  header: {
    flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 20, marginBottom: 20,
  },
  headerTitle: { fontSize: 20 },
  backBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },

  bookingCard: {
    marginHorizontal: 20, padding: 16, marginBottom: 24,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  bookingRow: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", paddingVertical: 8 },
  bookingLabel: { fontSize: 13 },
  bookingValue: { fontSize: 14 },
  bookingDivider: { height: 1 },

  formSection: { paddingHorizontal: 20, marginBottom: 20 },
  fieldLabel: { fontSize: 15, textAlign: "right", marginBottom: 10 },

  dropdown: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", padding: 14, borderWidth: 1.5 },
  dropdownText: { fontSize: 14, flex: 1, textAlign: "right" },

  dropdownMenu: { marginTop: 8, borderWidth: 1, overflow: "hidden" },
  dropdownItem: {
    flexDirection: "row-reverse", alignItems: "center", paddingVertical: 13, paddingHorizontal: 16,
    gap: 8, borderBottomWidth: 1,
  },
  dropdownItemText: { fontSize: 14, flex: 1, textAlign: "right" },

  textAreaContainer: { borderWidth: 1.5, padding: 4 },
  textArea: {
    minHeight: 120, paddingHorizontal: 14, paddingVertical: 12,
    fontSize: 14, textAlign: "right", textAlignVertical: "top",
  },
  charCount: { fontSize: 11, textAlign: "left", marginTop: 6 },

  photosRow: { flexDirection: "row-reverse", gap: 12, flexWrap: "wrap" },
  photoThumb: {
    width: 80, height: 80, alignItems: "center", justifyContent: "center",
  },
  photoRemove: {
    position: "absolute", top: -4, left: -4,
    width: 22, height: 22, borderRadius: 11, alignItems: "center", justifyContent: "center",
  },
  addPhotoBtn: {
    width: 80, height: 80, alignItems: "center", justifyContent: "center",
    borderWidth: 1.5, borderStyle: "dashed", gap: 4,
  },
  addPhotoText: { fontSize: 9 },
  photoHint: { fontSize: 11, textAlign: "right", marginTop: 8 },

  noteCard: { marginHorizontal: 20, padding: 16, marginBottom: 20 },
  noteRow: { flexDirection: "row-reverse", alignItems: "center", gap: 10 },
  noteText: { fontSize: 12, flex: 1, textAlign: "right", lineHeight: 20 },

  bottomBar: {
    position: "absolute", left: 0, right: 0, bottom: 0,
    paddingHorizontal: 20, paddingTop: 12, borderTopWidth: 1,
    shadowColor: "#000", shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 8,
  },
  submitBtn: { alignItems: "center", justifyContent: "center", paddingVertical: 16, borderRadius: 9999 },
  submitBtnText: { color: "#FFF", fontSize: 17 },
});
