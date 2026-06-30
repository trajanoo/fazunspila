import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, font } from '../theme';

interface Props {
  rating: number;
  reviews?: number;
  size?: number;
  showCount?: boolean;
}

export default function RatingStars({ rating, reviews, size = 14, showCount = true }: Props) {
  return (
    <View style={styles.row}>
      <Ionicons name="star" size={size} color={colors.star} />
      <Text style={[styles.value, { fontSize: size + 1 }]}>{rating.toFixed(1)}</Text>
      {showCount && reviews != null && (
        <Text style={[styles.count, { fontSize: size }]}>({reviews})</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  value: {
    fontWeight: font.weight.bold,
    color: colors.text,
    marginLeft: 3,
  },
  count: {
    color: colors.textMuted,
    marginLeft: 3,
  },
});
