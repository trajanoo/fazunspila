import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, font, radius } from '../theme';

interface Props {
  size?: number;
  light?: boolean;
}

export default function Logo({ size = 28, light }: Props) {
  return (
    <View style={styles.row}>
      <View style={[styles.mark, { width: size * 1.4, height: size * 1.4, borderRadius: radius.md }]}>
        <Ionicons name="hammer" size={size * 0.8} color={colors.white} />
      </View>
      <Text style={[styles.text, { fontSize: size, color: light ? colors.white : colors.text }]}>
        Faz<Text style={{ color: colors.primary }}>Uns</Text>Pila
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  mark: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-8deg' }],
  },
  text: { fontWeight: font.weight.heavy, letterSpacing: -0.5 },
});
