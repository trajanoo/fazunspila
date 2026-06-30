import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, font, radius, spacing } from '../theme';

interface Props {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  color?: string;
  bg?: string;
}

export default function Tag({ label, icon, color = colors.primaryDark, bg = colors.primarySoft }: Props) {
  return (
    <View style={[styles.tag, { backgroundColor: bg }]}>
      {icon && <Ionicons name={icon} size={12} color={color} style={{ marginRight: 4 }} />}
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.sm,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: font.size.xs,
    fontWeight: font.weight.semibold,
  },
});
