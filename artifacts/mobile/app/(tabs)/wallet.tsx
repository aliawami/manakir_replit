import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import React, { useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useBookings, type TransactionType } from "@/context/BookingsContext";
import { useColors } from "@/hooks/useColors";

const topUpAmounts = [50, 100, 200, 500];
type TxFilter = "all" | "deposit" | "debit" | "refund";

export default function WalletScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { walletBalance, loyaltyPoints, transactions, addFunds, convertPoints } = useBookings();
  const [txFilter, setTxFilter] = useState<TxFilter>("all");
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const filteredTx = useMemo(() => {
    if (txFilter === "all") return transactions;
    return transactions.filter((t) => t.type === txFilter);
  }, [transactions, txFilter]);

  const filterTabs: { key: TxFilter; label: string }[] = [
    { key: "all", label: "الكل" },
    { key: "deposit", label: "إيداع" },
    { key: "debit", label: "خصم" },
    { key: "refund", label: "استرداد" },
  ];

  const handleTopUp = (amount: number) => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      "شحن المحفظة",
      `هل تريدين إضافة ${amount} ر.س إلى محفظتك؟`,
      [
        { text: "لا", style: "cancel" },
        {
          text: "نعم",
          onPress: () => {
            addFunds(amount);
            if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          },
        },
      ]
    );
  };

  const handleWithdraw = () => {
    Alert.alert("سحب الرصيد", "ستتوفر هذه الميزة قريباً");
  };

  const handleConvertPoints = () => {
    if (loyaltyPoints <= 0) {
      Alert.alert("نقاط الولاء", "لا توجد نقاط متاحة للتحويل");
      return;
    }
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      "تحويل النقاط",
      `تحويل ${loyaltyPoints} نقطة إلى ${loyaltyPoints} ر.س؟`,
      [
        { text: "لا", style: "cancel" },
        {
          text: "نعم، حوّلي",
          onPress: () => {
            convertPoints();
            if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          },
        },
      ]
    );
  };

  const txIconName = (type: TransactionType): string => {
    switch (type) {
      case "deposit": return "arrow-down-left";
      case "debit": return "arrow-up-right";
      case "refund": return "rotate-ccw";
    }
  };

  const txIconColor = (type: TransactionType): string => {
    switch (type) {
      case "deposit": return "#4CAF50";
      case "debit": return colors.destructive;
      case "refund": return "#FF9800";
    }
  };

  const txAmountPrefix = (type: TransactionType): string => {
    switch (type) {
      case "deposit": return "+";
      case "debit": return "";
      case "refund": return "+";
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPadding + 16, paddingBottom: isWeb ? 84 + 34 : 100 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          المحفظة
        </Text>
      </View>

      <View style={styles.balanceSection}>
        <LinearGradient
          colors={[colors.primary, colors.plum]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.balanceCard, { borderRadius: colors.radius }]}
        >
          <Feather name="credit-card" size={28} color="rgba(255,255,255,0.3)" style={styles.balanceIcon} />
          <Text style={[styles.balanceLabel, { fontFamily: "Tajawal_400Regular" }]}>
            الرصيد الحالي
          </Text>
          <Text style={[styles.balanceAmount, { fontFamily: "Tajawal_700Bold" }]}>
            {walletBalance.toLocaleString("ar-SA", { minimumFractionDigits: 2 })} ر.س
          </Text>
          <Text style={[styles.balanceSubtext, { fontFamily: "Tajawal_400Regular" }]}>
            محفظة مناكير
          </Text>
        </LinearGradient>
      </View>

      <View style={styles.actionsRow}>
        <Pressable
          onPress={handleWithdraw}
          style={({ pressed }) => [
            styles.actionBtn,
            { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius, opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <View style={[styles.actionIconCircle, { backgroundColor: colors.accent + "15" }]}>
            <Feather name="arrow-up-right" size={18} color={colors.accent} />
          </View>
          <Text style={[styles.actionLabel, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
            سحب الرصيد
          </Text>
        </Pressable>
        <Pressable
          onPress={() => handleTopUp(100)}
          style={({ pressed }) => [
            styles.actionBtn,
            { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius, opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <View style={[styles.actionIconCircle, { backgroundColor: colors.primary + "15" }]}>
            <Feather name="arrow-down-left" size={18} color={colors.primary} />
          </View>
          <Text style={[styles.actionLabel, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
            شحن المحفظة
          </Text>
        </Pressable>
      </View>

      <View style={[styles.loyaltyCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        <View style={styles.loyaltyHeader}>
          <Pressable
            onPress={handleConvertPoints}
            style={[styles.convertBtn, { backgroundColor: colors.primary + "15", borderRadius: colors.radius - 6 }]}
          >
            <Text style={[styles.convertBtnText, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
              حوّلي إلى رصيد
            </Text>
          </Pressable>
          <View style={styles.loyaltyInfo}>
            <Text style={[styles.loyaltyTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
              نقاط الولاء
            </Text>
            <Text style={[styles.loyaltyPoints, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
              {loyaltyPoints} نقطة
            </Text>
          </View>
        </View>
        <View style={[styles.conversionNote, { backgroundColor: colors.secondary, borderRadius: colors.radius - 8 }]}>
          <Text style={[styles.conversionText, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
            ١ نقطة = ١ ر.س
          </Text>
          <Feather name="info" size={13} color={colors.mutedForeground} />
        </View>
      </View>

      <View style={styles.topUpSection}>
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          شحن سريع
        </Text>
        <View style={styles.topUpGrid}>
          {topUpAmounts.map((amount) => (
            <Pressable
              key={amount}
              onPress={() => handleTopUp(amount)}
              style={({ pressed }) => [
                styles.topUpBtn,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  borderRadius: colors.radius,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Text style={[styles.topUpAmount, { color: colors.primary, fontFamily: "Tajawal_700Bold" }]}>
                {amount}
              </Text>
              <Text style={[styles.topUpCurrency, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                ر.س
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.txSection}>
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          سجل المعاملات
        </Text>
        <View style={styles.txFilterRow}>
          {filterTabs.map((tab) => (
            <Pressable
              key={tab.key}
              onPress={() => setTxFilter(tab.key)}
              style={[
                styles.txFilterPill,
                {
                  backgroundColor: txFilter === tab.key ? colors.primary : colors.card,
                  borderColor: txFilter === tab.key ? colors.primary : colors.border,
                  borderRadius: colors.radius - 6,
                },
              ]}
            >
              <Text
                style={[
                  styles.txFilterText,
                  {
                    color: txFilter === tab.key ? colors.primaryForeground : colors.mutedForeground,
                    fontFamily: "Tajawal_500Medium",
                  },
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {filteredTx.length === 0 ? (
          <View style={styles.emptyTx}>
            <Feather name="inbox" size={40} color={colors.mutedForeground} />
            <Text style={[styles.emptyTxText, { color: colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
              لا توجد معاملات
            </Text>
          </View>
        ) : (
          filteredTx.map((tx) => (
            <View key={tx.id} style={[styles.txRow, { borderBottomColor: colors.border }]}>
              <View style={styles.txAmountCol}>
                <Text
                  style={[
                    styles.txAmount,
                    {
                      color: tx.type === "debit" ? colors.destructive : "#4CAF50",
                      fontFamily: "Tajawal_700Bold",
                    },
                  ]}
                >
                  {txAmountPrefix(tx.type)}{Math.abs(tx.amount)} ر.س
                </Text>
                <Text style={[styles.txBalanceAfter, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                  الرصيد: {tx.balanceAfter} ر.س
                </Text>
              </View>
              <View style={styles.txInfo}>
                <Text style={[styles.txDesc, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                  {tx.description}
                </Text>
                <Text style={[styles.txDate, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                  {tx.date}
                </Text>
              </View>
              <View style={[styles.txIconCircle, { backgroundColor: txIconColor(tx.type) + "15" }]}>
                <Feather name={txIconName(tx.type) as any} size={16} color={txIconColor(tx.type)} />
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, marginBottom: 16 },
  title: { fontSize: 28, textAlign: "right" },

  balanceSection: { paddingHorizontal: 20, marginBottom: 20 },
  balanceCard: { padding: 24, alignItems: "center" },
  balanceIcon: { position: "absolute", top: 16, left: 16 },
  balanceLabel: { fontSize: 14, color: "rgba(255,255,255,0.75)", marginBottom: 8 },
  balanceAmount: { fontSize: 34, color: "#FFFFFF", marginBottom: 4 },
  balanceSubtext: { fontSize: 12, color: "rgba(255,255,255,0.5)" },

  actionsRow: { flexDirection: "row-reverse", paddingHorizontal: 20, gap: 12, marginBottom: 20 },
  actionBtn: {
    flex: 1, alignItems: "center", paddingVertical: 16, borderWidth: 1, gap: 8,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  actionIconCircle: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  actionLabel: { fontSize: 13 },

  loyaltyCard: {
    marginHorizontal: 20, padding: 16, marginBottom: 24, gap: 12,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  loyaltyHeader: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center" },
  loyaltyInfo: { alignItems: "flex-end", gap: 2 },
  loyaltyTitle: { fontSize: 15 },
  loyaltyPoints: { fontSize: 20 },
  convertBtn: { paddingHorizontal: 14, paddingVertical: 8 },
  convertBtnText: { fontSize: 12 },
  conversionNote: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "center", paddingVertical: 8, gap: 6 },
  conversionText: { fontSize: 12 },

  topUpSection: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: { fontSize: 16, textAlign: "right", marginBottom: 12 },
  topUpGrid: { flexDirection: "row-reverse", gap: 10 },
  topUpBtn: { flex: 1, alignItems: "center", paddingVertical: 14, borderWidth: 1 },
  topUpAmount: { fontSize: 18 },
  topUpCurrency: { fontSize: 10, marginTop: 2 },

  txSection: { paddingHorizontal: 20 },
  txFilterRow: { flexDirection: "row-reverse", gap: 8, marginBottom: 16 },
  txFilterPill: { paddingHorizontal: 14, paddingVertical: 7, borderWidth: 1 },
  txFilterText: { fontSize: 12 },
  emptyTx: { alignItems: "center", paddingVertical: 40, gap: 12 },
  emptyTxText: { fontSize: 14 },
  txRow: {
    flexDirection: "row-reverse", alignItems: "center", paddingVertical: 14,
    borderBottomWidth: 1, gap: 12,
  },
  txIconCircle: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  txInfo: { flex: 1, alignItems: "flex-end", gap: 2 },
  txDesc: { fontSize: 13 },
  txDate: { fontSize: 11 },
  txAmountCol: { alignItems: "flex-start", gap: 2 },
  txAmount: { fontSize: 14 },
  txBalanceAfter: { fontSize: 10 },
});
