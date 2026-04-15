import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SalonCard } from "@/components/SalonCard";
import { salons } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function SearchScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const isWeb = Platform.OS === "web";
  const topPadding = isWeb ? 67 : insets.top;

  const filteredSalons = useMemo(() => {
    if (!query.trim()) return salons;
    const q = query.trim().toLowerCase();
    return salons.filter(
      (s) =>
        s.nameAr.includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.addressAr.includes(q)
    );
  }, [query]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPadding + 16 }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
          البحث
        </Text>
      </View>

      <View
        style={[
          styles.searchBar,
          {
            backgroundColor: colors.card,
            borderRadius: colors.radius,
            borderColor: colors.border,
          },
        ]}
      >
        <Feather name="search" size={18} color={colors.mutedForeground} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="ابحثي عن خدمة أو صالون..."
          placeholderTextColor={colors.mutedForeground}
          style={[styles.searchInput, { color: colors.foreground, fontFamily: "Tajawal_400Regular" }]}
          autoFocus
        />
        {query.length > 0 && (
          <Pressable onPress={() => setQuery("")}>
            <Feather name="x" size={18} color={colors.mutedForeground} />
          </Pressable>
        )}
      </View>

      <FlatList
        data={filteredSalons}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.resultsList, { paddingBottom: isWeb ? 84 + 34 : 100 }]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <SalonCard
            salon={item}
            onPress={() => router.push({ pathname: "/store-detail", params: { id: item.id } })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="search" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground, fontFamily: "Tajawal_500Medium" }]}>
              لا توجد نتائج
            </Text>
            <Text style={[styles.emptySubtext, { color: colors.mutedForeground, fontFamily: "Tajawal_400Regular" }]}>
              جربي كلمات بحث مختلفة
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, marginBottom: 16 },
  title: { fontSize: 28, textAlign: "right" },
  searchBar: {
    flexDirection: "row-reverse", alignItems: "center",
    marginHorizontal: 20, paddingHorizontal: 16, paddingVertical: 12,
    borderWidth: 1, gap: 10, marginBottom: 16,
  },
  searchInput: { flex: 1, fontSize: 14, textAlign: "right" },
  resultsList: { paddingHorizontal: 20 },
  empty: { alignItems: "center", justifyContent: "center", paddingTop: 80, gap: 12 },
  emptyText: { fontSize: 16 },
  emptySubtext: { fontSize: 13 },
});
