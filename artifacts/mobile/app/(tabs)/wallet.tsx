import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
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

const topUpAmounts = [50, 100, 200, 500];

export default function WalletScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { walletBalance, addFunds, bookings } = useBookings();
  const isWeb = Platform.OS === "web";

  const topPadding = isWeb ? 67 : insets.top;

  const recentTransactions = bookings
    .filter((b) => b.status !== "cancelled")
    .slice(0, 5)
    .map((b) => ({
      id: b.id,
      label: b.serviceNameAr,
      amount: -b.price,
      date: b.date,
    }));

  const handleTopUp = (amount: number) => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      "اضافة رصيد",
      `هل تريدين اضافة ${amount} ر.س الى محفظتك؟`,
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
          <View style={styles.balanceHeader}>
            <Feather name="credit-card" size={24} color="rgba(255,255,255,0.8)" />
            <Text style={[styles.balanceLabel, { fontFamily: "Tajawal_400Regular" }]}>
              الرصيد الحالي
            </Text>
          </View>
          <Text style={[styles.balanceAmount, { fontFamily: "Tajawal_700Bold" }]}>
            {walletBalance.toFixed(0)} ر.س
          </Text>
          <Text style={[styles.balanceSubtext, { fontFamily: "Tajawal_400Regular" }]}>
            محفظة مناكير
          </Text>
        </LinearGradient>
      </View>

      <View style={styles.topUpSection}>
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          اضافة رصيد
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

      <View style={styles.transactionsSection}>
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          المعاملات الاخيرة
        </Text>
        {recentTransactions.length === 0 ? (
          <View style={styles.emptyTransactions}>
            <Feather name="inbox" size={40} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
              لا توجد معاملات
            </Text>
          </View>
        ) : (
          recentTransactions.map((tx) => (
            <View
              key={tx.id}
              style={[styles.txRow, { borderBottomColor: colors.border }]}
            >
              <Text style={[styles.txAmount, { color: colors.destructive, fontFamily: "Tajawal_700Bold" }]}>
                {tx.amount} ر.س
              </Text>
              <View style={styles.txDetails}>
                <Text style={[styles.txLabel, { color: colors.foreground, fontFamily: "Tajawal_500Medium" }]}>
                  {tx.label}
                </Text>
                <Text style={[styles.txDate, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
                  {tx.date}
                </Text>
              </View>
            </View>
          ))
        )}
      </View>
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
  balanceSection: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  balanceCard: {
    padding: 24,
  },
  balanceHeader: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  balanceLabel: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
  },
  balanceAmount: {
    fontSize: 36,
    color: "#FFFFFF",
    textAlign: "right",
    marginBottom: 4,
  },
  balanceSubtext: {
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
    textAlign: "right",
  },
  topUpSection: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    textAlign: "right",
    marginBottom: 14,
  },
  topUpGrid: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    gap: 12,
  },
  topUpBtn: {
    width: "47%",
    alignItems: "center",
    paddingVertical: 18,
    borderWidth: 1,
  },
  topUpAmount: {
    fontSize: 22,
  },
  topUpCurrency: {
    fontSize: 12,
    marginTop: 2,
  },
  transactionsSection: {
    paddingHorizontal: 20,
  },
  emptyTransactions: {
    alignItems: "center",
    paddingVertical: 40,
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
  },
  txRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  txDetails: {
    alignItems: "flex-end",
  },
  txLabel: {
    fontSize: 14,
  },
  txDate: {
    fontSize: 11,
    marginTop: 2,
  },
  txAmount: {
    fontSize: 15,
  },
});
