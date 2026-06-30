import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { categories } from '../data/mock';
import { Service } from '../types';
import { colors, font, radius, shadow, spacing } from '../theme';
import { formatBRL, formatDistance } from '../utils/format';
import Avatar from './Avatar';
import RatingStars from './RatingStars';
import Tag from './Tag';

interface Props {
  service: Service;
  onPress?: () => void;
}

function categoryLabel(id: string) {
  return categories.find((c) => c.id === id)?.label ?? 'Serviço';
}

export default function ServiceCard({ service, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.96 }]}
    >
      <View style={styles.topRow}>
        <View style={styles.tags}>
          <Tag label={categoryLabel(service.categoryId)} />
          {service.urgent && (
            <Tag label="Urgente" icon="flame" color={colors.accent} bg={colors.accentSoft} />
          )}
        </View>
        <Text style={styles.time}>{service.createdAt}</Text>
      </View>

      <Text style={styles.title} numberOfLines={2}>
        {service.title}
      </Text>
      <Text style={styles.desc} numberOfLines={2}>
        {service.description}
      </Text>

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Ionicons name="location-outline" size={14} color={colors.textMuted} />
          <Text style={styles.metaText}>{formatDistance(service.distanceKm)}</Text>
        </View>
        <View style={styles.metaItem}>
          <Ionicons name="time-outline" size={14} color={colors.textMuted} />
          <Text style={styles.metaText}>{service.deadline}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.bottomRow}>
        <View style={styles.owner}>
          <Avatar uri={service.owner.avatar} size={34} verified={service.owner.verified} />
          <View style={{ marginLeft: spacing.sm }}>
            <Text style={styles.ownerName}>{service.owner.name}</Text>
            <RatingStars rating={service.owner.rating} reviews={service.owner.reviews} size={12} />
          </View>
        </View>
        <View style={styles.priceBox}>
          <Text style={styles.price}>{formatBRL(service.price)}</Text>
          <Text style={styles.priceHint}>{service.negotiable ? 'negociável' : 'fixo'}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  tags: { flexDirection: 'row', gap: 6 },
  time: { fontSize: font.size.xs, color: colors.textFaint },
  title: {
    fontSize: font.size.lg,
    fontWeight: font.weight.bold,
    color: colors.text,
    marginBottom: 4,
  },
  desc: {
    fontSize: font.size.sm,
    color: colors.textMuted,
    lineHeight: 19,
  },
  metaRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.md,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: font.size.xs, color: colors.textMuted },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  owner: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  ownerName: {
    fontSize: font.size.sm,
    fontWeight: font.weight.semibold,
    color: colors.text,
  },
  priceBox: { alignItems: 'flex-end' },
  price: {
    fontSize: font.size.xl,
    fontWeight: font.weight.heavy,
    color: colors.primaryDark,
  },
  priceHint: { fontSize: font.size.xs, color: colors.textFaint },
});
