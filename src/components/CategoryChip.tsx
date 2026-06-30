import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Category } from '../types';
import { colors, font, radius, spacing } from '../theme';

interface Props {
  category: Category;
  active?: boolean;
  onPress?: () => void;
}

export default function CategoryChip({ category, active, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, active ? styles.chipActive : styles.chipIdle]}
    >
      <Ionicons
        name={category.icon as keyof typeof Ionicons.glyphMap}
        size={16}
        color={active ? colors.white : colors.primary}
      />
      <Text style={[styles.label, { color: active ? colors.white : colors.text }]}>
        {category.label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 1,
    borderRadius: radius.pill,
    marginRight: spacing.sm,
    gap: 6,
  },
  chipIdle: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primary,
  },
  label: {
    fontSize: font.size.sm,
    fontWeight: font.weight.semibold,
  },
});
