import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import RatingStars from '../components/RatingStars';
import Tag from '../components/Tag';
import { categories } from '../data/mock';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../navigation/types';
import { colors, font, radius, shadow, spacing } from '../theme';
import { formatBRL, formatDistance } from '../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'ServiceDetail'>;

export default function ServiceDetailScreen({ route, navigation }: Props) {
  const { serviceId } = route.params;
  const { services, conversations } = useApp();
  const service = services.find((s) => s.id === serviceId);

  if (!service) return null;

  const category = categories.find((c) => c.id === service.categoryId);
  const existing = conversations.find((c) => c.withUser.id === service.owner.id);
  const chatId = existing?.id ?? conversations[0]?.id;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.circleBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.topTitle}>Detalhes</Text>
        <Pressable hitSlop={10} style={styles.circleBtn}>
          <Ionicons name="bookmark-outline" size={20} color={colors.text} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.tagsRow}>
          <Tag label={category?.label ?? 'Serviço'} icon={category?.icon as any} />
          {service.urgent && (
            <Tag label="Urgente" icon="flame" color={colors.accent} bg={colors.accentSoft} />
          )}
          <Tag
            label={service.status === 'aberto' ? 'Aberto' : service.status === 'em_negociacao' ? 'Em negociação' : 'Concluído'}
            icon="ellipse"
            color={colors.textMuted}
            bg={colors.border}
          />
        </View>

        <Text style={styles.title}>{service.title}</Text>
        <Text style={styles.posted}>Publicado {service.createdAt}</Text>

        <View style={styles.priceCard}>
          <View>
            <Text style={styles.priceLabel}>Valor oferecido</Text>
            <Text style={styles.price}>{formatBRL(service.price)}</Text>
          </View>
          <Tag
            label={service.negotiable ? 'Negociável' : 'Valor fixo'}
            icon={service.negotiable ? 'swap-horizontal' : 'lock-closed'}
          />
        </View>

        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={20} color={colors.primary} />
            <Text style={styles.infoLabel}>Prazo</Text>
            <Text style={styles.infoValue}>{service.deadline}</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Ionicons name="location-outline" size={20} color={colors.primary} />
            <Text style={styles.infoLabel}>Distância</Text>
            <Text style={styles.infoValue}>{formatDistance(service.distanceKm)}</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Ionicons name="navigate-outline" size={20} color={colors.primary} />
            <Text style={styles.infoLabel}>Local</Text>
            <Text style={styles.infoValue} numberOfLines={1}>{service.location}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Descrição</Text>
        <Text style={styles.description}>{service.description}</Text>

        <Text style={styles.sectionTitle}>Quem publicou</Text>
        <View style={styles.ownerCard}>
          <Avatar uri={service.owner.avatar} size={56} verified={service.owner.verified} />
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text style={styles.ownerName}>{service.owner.name}</Text>
            <RatingStars rating={service.owner.rating} reviews={service.owner.reviews} size={13} />
            <View style={styles.ownerCity}>
              <Ionicons name="location-outline" size={13} color={colors.textMuted} />
              <Text style={styles.ownerCityText}>{service.owner.city}</Text>
            </View>
          </View>
          <Pressable style={styles.viewProfile}>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </Pressable>
        </View>

        <View style={styles.safety}>
          <Ionicons name="shield-checkmark" size={18} color={colors.primary} />
          <Text style={styles.safetyText}>
            Combine pagamentos pelo app e confira as avaliações antes de fechar.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerPrice}>
          <Text style={styles.footerLabel}>Valor</Text>
          <Text style={styles.footerValue}>{formatBRL(service.price)}</Text>
        </View>
        <Button
          title="Negociar no chat"
          icon="chatbubble-ellipses"
          fullWidth={false}
          style={{ flex: 1 }}
          onPress={() => chatId && navigation.navigate('Chat', { conversationId: chatId })}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  topTitle: { fontSize: font.size.md, fontWeight: font.weight.bold, color: colors.text },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  scroll: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl },
  tagsRow: { flexDirection: 'row', gap: 6, marginTop: spacing.sm, flexWrap: 'wrap' },
  title: {
    fontSize: font.size.xxl,
    fontWeight: font.weight.heavy,
    color: colors.text,
    marginTop: spacing.md,
    lineHeight: 32,
  },
  posted: { fontSize: font.size.sm, color: colors.textFaint, marginTop: 4 },
  priceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.primarySoft,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  priceLabel: { fontSize: font.size.sm, color: colors.primaryDark },
  price: { fontSize: font.size.huge, fontWeight: font.weight.heavy, color: colors.primaryDark },
  infoGrid: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginTop: spacing.md,
    ...shadow.soft,
  },
  infoItem: { flex: 1, alignItems: 'center', gap: 4 },
  infoDivider: { width: 1, backgroundColor: colors.border },
  infoLabel: { fontSize: font.size.xs, color: colors.textMuted, marginTop: 2 },
  infoValue: { fontSize: font.size.sm, fontWeight: font.weight.bold, color: colors.text, textAlign: 'center' },
  sectionTitle: {
    fontSize: font.size.lg,
    fontWeight: font.weight.bold,
    color: colors.text,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  description: { fontSize: font.size.md, color: colors.textMuted, lineHeight: 23 },
  ownerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    ...shadow.soft,
  },
  ownerName: { fontSize: font.size.md, fontWeight: font.weight.bold, color: colors.text, marginBottom: 3 },
  ownerCity: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 3 },
  ownerCityText: { fontSize: font.size.xs, color: colors.textMuted },
  viewProfile: { padding: spacing.sm },
  safety: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  safetyText: { flex: 1, fontSize: font.size.xs, color: colors.textMuted, lineHeight: 17 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerPrice: {},
  footerLabel: { fontSize: font.size.xs, color: colors.textMuted },
  footerValue: { fontSize: font.size.xl, fontWeight: font.weight.heavy, color: colors.primaryDark },
});
