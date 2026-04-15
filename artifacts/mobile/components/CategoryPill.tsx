import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Category } from "@/constants/data";

interface Props {
  category: Category;
  isSelected: boolean;
  onPress: () => void;
}

export function CategoryPill({ category, isSelected, onPress }: Props) {
  const colors = useColors();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.pill,
        {
          backgroundColor: isSelected ? colors.primary : colors.card,
          borderColor: isSelected ? colors.primary : colors.border,
          borderRadius: colors.radius,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <View
        style={[
          styles.iconWrap,
          {
            backgroundColor: isSelected ? "rgba(255,255,255,0.2)" : colors.secondary,
            borderRadius: colors.radius - 4,
          },
        ]}
      >
        <Feather
          name={category.icon as any}
          size={16}
          color={isSelected ? colors.primaryForeground : colors.primary}
        />
      </View>
      <Text
        style={[
          styles.label,
          {
            color: isSelected ? colors.primaryForeground : colors.foreground,
            fontFamily: "Tajawal_500Medium",
          },
        ]}
      >
        {category.nameAr}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    marginLeft: 10,
    gap: 8,
  },
  iconWrap: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 13,
  },
});
