import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from '../components/Avatar';
import RatingStars from '../components/RatingStars';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../navigation/types';
import { colors, font, radius, shadow, spacing } from '../theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const suggestedSkills = [
  'Montagem de móveis',
  'Pequenos reparos',
  'Pintura',
  'Elétrica básica',
  'Limpeza',
  'Jardinagem',
  'Mudanças',
  'Encanamento',
  'Informática',
  'Cuidado com pets',
];

const menu: { icon: keyof typeof Ionicons.glyphMap; label: string; badge?: string }[] = [
  { icon: 'briefcase-outline', label: 'Meus serviços' },
  { icon: 'star-outline', label: 'Avaliações recebidas' },
  { icon: 'card-outline', label: 'Pagamentos e carteira' },
  { icon: 'notifications-outline', label: 'Notificações' },
  { icon: 'shield-checkmark-outline', label: 'Verificação de identidade', badge: 'Pendente' },
  { icon: 'help-circle-outline', label: 'Ajuda e suporte' },
];

export default function ProfileScreen() {
  const navigation = useNavigation<Nav>();
  const { user, role, setRole, toggleSkill, signOut } = useApp();
  const skills = user.skills ?? [];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <Text style={styles.heading}>Perfil</Text>
          <Pressable style={styles.settings} hitSlop={8}>
            <Ionicons name="settings-outline" size={22} color={colors.text} />
          </Pressable>
        </View>

        <View style={styles.card}>
          <View style={styles.profileTop}>
            <Avatar uri={user.avatar} size={72} verified={user.verified} />
            <View style={{ flex: 1, marginLeft: spacing.lg }}>
              <Text style={styles.name}>{user.name}</Text>
              <View style={styles.cityRow}>
                <Ionicons name="location-outline" size={14} color={colors.textMuted} />
                <Text style={styles.city}>{user.city}</Text>
              </View>
              <RatingStars rating={user.rating} reviews={user.reviews} size={14} />
            </View>
            <Pressable style={styles.editBtn}>
              <Ionicons name="create-outline" size={18} color={colors.primary} />
            </Pressable>
          </View>

          {user.bio && <Text style={styles.bio}>{user.bio}</Text>}

          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{user.jobsDone ?? 0}</Text>
              <Text style={styles.statLabel}>Trampos</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{user.rating.toFixed(1)}</Text>
              <Text style={styles.statLabel}>Nota</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{user.reviews}</Text>
              <Text style={styles.statLabel}>Avaliações</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Usando como</Text>
        <View style={styles.roleSwitch}>
          {(['trabalhador', 'cliente'] as const).map((r) => (
            <Pressable
              key={r}
              style={[styles.roleOption, role === r && styles.roleOptionActive]}
              onPress={() => setRole(r)}
            >
              <Ionicons
                name={r === 'trabalhador' ? 'briefcase' : 'megaphone'}
                size={18}
                color={role === r ? colors.white : colors.primary}
              />
              <Text style={[styles.roleText, role === r && { color: colors.white }]}>
                {r === 'trabalhador' ? 'Trabalhador' : 'Cliente'}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>O que eu faço</Text>
          <Text style={styles.sectionHint}>toca pra marcar</Text>
        </View>
        <View style={styles.skillsWrap}>
          {suggestedSkills.map((skill) => {
            const active = skills.includes(skill);
            return (
              <Pressable
                key={skill}
                onPress={() => toggleSkill(skill)}
                style={[styles.skill, active && styles.skillActive]}
              >
                {active && (
                  <Ionicons name="checkmark" size={14} color={colors.white} style={{ marginRight: 4 }} />
                )}
                <Text style={[styles.skillText, active && { color: colors.white }]}>{skill}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.menu}>
          {menu.map((item, idx) => (
            <Pressable
              key={item.label}
              style={[styles.menuItem, idx < menu.length - 1 && styles.menuBorder]}
            >
              <View style={styles.menuIcon}>
                <Ionicons name={item.icon} size={20} color={colors.primary} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              {item.badge && (
                <View style={styles.menuBadge}>
                  <Text style={styles.menuBadgeText}>{item.badge}</Text>
                </View>
              )}
              <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />
            </Pressable>
          ))}
        </View>

        <Pressable
          style={styles.logout}
          onPress={() => {
            signOut();
            navigation.replace('Login');
          }}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.danger} />
          <Text style={styles.logoutText}>Sair da conta</Text>
        </Pressable>

        <Text style={styles.version}>FazUnsPila • versão 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm, paddingBottom: spacing.xxl },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  heading: { fontSize: font.size.xxl, fontWeight: font.weight.heavy, color: colors.text },
  settings: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.lg, ...shadow.card },
  profileTop: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: font.size.xl, fontWeight: font.weight.heavy, color: colors.text },
  cityRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginVertical: 3 },
  city: { fontSize: font.size.sm, color: colors.textMuted },
  editBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bio: { fontSize: font.size.sm, color: colors.textMuted, lineHeight: 20, marginTop: spacing.md },
  stats: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  stat: { flex: 1, alignItems: 'center' },
  statDivider: { width: 1, backgroundColor: colors.border },
  statValue: { fontSize: font.size.xl, fontWeight: font.weight.heavy, color: colors.text },
  statLabel: { fontSize: font.size.xs, color: colors.textMuted, marginTop: 2 },
  sectionTitle: { fontSize: font.size.lg, fontWeight: font.weight.bold, color: colors.text },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  sectionHint: { fontSize: font.size.xs, color: colors.textFaint },
  roleSwitch: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: 5,
    marginTop: spacing.md,
    gap: 5,
    borderWidth: 1,
    borderColor: colors.border,
  },
  roleOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: spacing.md,
    borderRadius: radius.sm,
  },
  roleOptionActive: { backgroundColor: colors.primary },
  roleText: { fontSize: font.size.md, fontWeight: font.weight.semibold, color: colors.text },
  skillsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  skill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  skillActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  skillText: { fontSize: font.size.sm, color: colors.text, fontWeight: font.weight.medium },
  menu: { backgroundColor: colors.card, borderRadius: radius.lg, marginTop: spacing.xl, ...shadow.soft },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: spacing.lg, gap: spacing.md },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  menuIcon: {
    width: 38,
    height: 38,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: { flex: 1, fontSize: font.size.md, color: colors.text, fontWeight: font.weight.medium },
  menuBadge: {
    backgroundColor: colors.accentSoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.sm,
  },
  menuBadgeText: { fontSize: font.size.xs, color: colors.accent, fontWeight: font.weight.bold },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.xl,
    paddingVertical: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  logoutText: { fontSize: font.size.md, color: colors.danger, fontWeight: font.weight.semibold },
  version: { textAlign: 'center', fontSize: font.size.xs, color: colors.textFaint, marginTop: spacing.lg },
});
