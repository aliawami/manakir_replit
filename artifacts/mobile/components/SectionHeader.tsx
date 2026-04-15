import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

interface Props {
  title: string;
  onSeeAll?: () => void;
}

export function SectionHeader({ title, onSeeAll }: Props) {
  const colors = useColors();

  return (
    <View style={styles.container}>
      {onSeeAll && (
        <Pressable onPress={onSeeAll}>
          <Text style={[styles.seeAll, { color: colors.primary, fontFamily: "Tajawal_500Medium" }]}>
            عرض الكل
          </Text>
        </Pressable>
      )}
      <Text style={[styles.title, { color: colors.foreground, fontFamily: "Tajawal_700Bold" }]}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
  },
  seeAll: {
    fontSize: 13,
  },
});
