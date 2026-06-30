import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { colors } from '../theme';

interface Props {
  uri: string;
  size?: number;
  verified?: boolean;
}

export default function Avatar({ uri, size = 48, verified }: Props) {
  return (
    <View>
      <Image
        source={{ uri }}
        style={[styles.img, { width: size, height: size, borderRadius: size / 2 }]}
      />
      {verified && (
        <View
          style={[
            styles.badge,
            { width: size * 0.34, height: size * 0.34, borderRadius: size * 0.17 },
          ]}
        >
          <Ionicons name="checkmark" size={size * 0.2} color={colors.white} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  img: {
    backgroundColor: colors.border,
  },
  badge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
});
