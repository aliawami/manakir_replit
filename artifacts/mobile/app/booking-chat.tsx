import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
import React, { useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useBookings } from "@/context/BookingsContext";
import { useColors } from "@/hooks/useColors";

type MessageType = "customer" | "salon" | "system";

interface ChatMessage {
  id: string;
  type: MessageType;
  text: string;
  time: string;
}

const initialMessages: ChatMessage[] = [
  { id: "m1", type: "system", text: "تم تأكيد الحجز", time: "٩:٣٠ ص" },
  { id: "m2", type: "salon", text: "أهلاً وسهلاً! حجزك مؤكد. ننتظرك بإذن الله 🌸", time: "٩:٣١ ص" },
  { id: "m3", type: "customer", text: "شكراً! هل أحتاج أجيب شي معي؟", time: "٩:٣٥ ص" },
  { id: "m4", type: "salon", text: "لا، كل شي جاهز عندنا. بس تعالي قبل الموعد بـ ٥ دقايق لو سمحتي 😊", time: "٩:٣٧ ص" },
  { id: "m5", type: "customer", text: "تمام، الله يسعدكم 💕", time: "٩:٣٨ ص" },
  { id: "m6", type: "system", text: "تم تسجيل الحضور", time: "١٠:٠٠ ص" },
];

export default function BookingChatScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { bookings } = useBookings();
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;
  const bottomPadding = isWeb ? 34 : insets.bottom;

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputText, setInputText] = useState("");
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const booking = bookings.find((b) => b.id === bookingId);

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      type: "customer",
      text: trimmed,
      time: new Date().toLocaleTimeString("ar-SA", { hour: "numeric", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  if (!booking) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPadding }]}>
        <View style={styles.emptyState}>
          <Feather name="message-circle" size={48} color={colors.mutedForeground} />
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

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    if (item.type === "system") {
      return (
        <View style={styles.systemMsgRow}>
          <View style={[styles.systemBubble, { backgroundColor: colors.border + "80", borderRadius: colors.radius - 4 }]}>
            <Text style={[styles.systemText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              {item.text}
            </Text>
            <Text style={[styles.systemTime, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              {item.time}
            </Text>
          </View>
        </View>
      );
    }

    const isCustomer = item.type === "customer";
    return (
      <View style={[styles.msgRow, isCustomer ? styles.msgRowRight : styles.msgRowLeft]}>
        <View
          style={[
            styles.bubble,
            {
              backgroundColor: isCustomer ? colors.primary : colors.card,
              borderRadius: colors.radius,
              borderTopRightRadius: isCustomer ? 4 : colors.radius,
              borderTopLeftRadius: isCustomer ? colors.radius : 4,
            },
            !isCustomer && { shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
          ]}
        >
          <Text
            style={[
              styles.bubbleText,
              {
                color: isCustomer ? "#FFF" : colors.foreground,
                fontFamily: "Tajawal_400Regular",
              },
            ]}
          >
            {item.text}
          </Text>
          <Text
            style={[
              styles.bubbleTime,
              {
                color: isCustomer ? "rgba(255,255,255,0.6)" : colors.mutedForeground,
                fontFamily: "Tajawal_400Regular",
              },
            ]}
          >
            {item.time}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={0}
    >
      <View style={[styles.header, { paddingTop: topPadding + 8, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={{ width: 40 }} />
        <View style={styles.headerCenter}>
          <Text style={[styles.headerSalon, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
            {booking.salonNameAr}
          </Text>
          <Text style={[styles.headerRef, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            {booking.referenceNumber}
          </Text>
        </View>
        <Pressable onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: colors.secondary, borderRadius: colors.radius - 4 }]}>
          <Feather name="arrow-right" size={20} color={colors.foreground} />
        </Pressable>
      </View>

      <Pressable
        onPress={() => setSummaryExpanded((p) => !p)}
        style={[styles.summaryBar, { backgroundColor: colors.card, borderBottomColor: colors.border }]}
      >
        <Feather name={summaryExpanded ? "chevron-up" : "chevron-down"} size={16} color={colors.mutedForeground} />
        <Text style={[styles.summaryToggleText, { color: colors.primary, fontFamily: "Tajawal_500Medium" }]}>
          ملخص الحجز
        </Text>
        <Feather name="file-text" size={14} color={colors.primary} />
      </Pressable>

      {summaryExpanded && (
        <View style={[styles.summaryCard, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {booking.date}
            </Text>
            <View style={styles.summaryLabelRow}>
              <Text style={[styles.summaryLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>التاريخ</Text>
              <Feather name="calendar" size={12} color={colors.mutedForeground} />
            </View>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {booking.time} — {booking.endTime}
            </Text>
            <View style={styles.summaryLabelRow}>
              <Text style={[styles.summaryLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>الوقت</Text>
              <Feather name="clock" size={12} color={colors.mutedForeground} />
            </View>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryValue, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
              {booking.slots.map((s) => s.serviceNameAr).join("، ")}
            </Text>
            <View style={styles.summaryLabelRow}>
              <Text style={[styles.summaryLabel, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>الخدمات</Text>
              <Feather name="layers" size={12} color={colors.mutedForeground} />
            </View>
          </View>
          <View style={[styles.summaryTotalRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.summaryTotal, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
              {booking.totalPrice} ر.س
            </Text>
            <Text style={[styles.summaryTotalLabel, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
              الإجمالي
            </Text>
          </View>
        </View>
      )}

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.chatList}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
      />

      <View style={[styles.inputBar, { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: bottomPadding + 8 }]}>
        <Pressable onPress={handleSend} style={[styles.sendBtn, { backgroundColor: colors.primary, borderRadius: colors.radius - 4 }]}>
          <Feather name="send" size={18} color="#FFF" style={{ transform: [{ rotate: "180deg" }] }} />
        </Pressable>
        <TextInput
          value={inputText}
          onChangeText={setInputText}
          placeholder="اكتبي رسالة..."
          placeholderTextColor={colors.mutedForeground}
          multiline
          style={[
            styles.input,
            {
              backgroundColor: colors.secondary,
              borderRadius: colors.radius - 4,
              color: colors.foreground,
              fontFamily: "Tajawal_400Regular",
            },
          ]}
          onSubmitEditing={handleSend}
        />
        <Pressable style={styles.attachBtn}>
          <Feather name="paperclip" size={20} color={colors.mutedForeground} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  emptyState: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  emptyText: { fontSize: 16 },
  emptyLink: { fontSize: 14, marginTop: 8 },

  header: {
    flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1,
  },
  headerCenter: { flex: 1, alignItems: "center", gap: 2 },
  headerSalon: { fontSize: 17 },
  headerRef: { fontSize: 11 },
  backBtn: { width: 38, height: 38, alignItems: "center", justifyContent: "center" },

  summaryBar: {
    flexDirection: "row-reverse", alignItems: "center", justifyContent: "center",
    paddingVertical: 10, gap: 6, borderBottomWidth: 1,
  },
  summaryToggleText: { fontSize: 13 },

  summaryCard: { paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1, gap: 10 },
  summaryRow: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center" },
  summaryLabelRow: { flexDirection: "row-reverse", alignItems: "center", gap: 5 },
  summaryLabel: { fontSize: 12 },
  summaryValue: { fontSize: 13 },
  summaryTotalRow: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTopWidth: 1 },
  summaryTotalLabel: { fontSize: 14 },
  summaryTotal: { fontSize: 16 },

  chatList: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },

  msgRow: { marginBottom: 4 },
  msgRowRight: { alignItems: "flex-end" },
  msgRowLeft: { alignItems: "flex-start" },

  bubble: { maxWidth: "80%", paddingHorizontal: 14, paddingVertical: 10 },
  bubbleText: { fontSize: 14, textAlign: "right", lineHeight: 22 },
  bubbleTime: { fontSize: 10, textAlign: "left", marginTop: 4 },

  systemMsgRow: { alignItems: "center", marginVertical: 8 },
  systemBubble: { paddingHorizontal: 16, paddingVertical: 6, flexDirection: "row-reverse", gap: 8, alignItems: "center" },
  systemText: { fontSize: 12, fontStyle: "italic" },
  systemTime: { fontSize: 10 },

  inputBar: {
    flexDirection: "row-reverse", alignItems: "flex-end", paddingHorizontal: 12, paddingTop: 10, gap: 8, borderTopWidth: 1,
  },
  attachBtn: { paddingBottom: 10 },
  input: {
    flex: 1, minHeight: 40, maxHeight: 100, paddingHorizontal: 14, paddingVertical: 10,
    fontSize: 14, textAlign: "right",
  },
  sendBtn: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
});
