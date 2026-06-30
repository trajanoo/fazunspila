import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryChip from '../components/CategoryChip';
import EmptyState from '../components/EmptyState';
import ServiceCard from '../components/ServiceCard';
import { categories } from '../data/mock';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../navigation/types';
import { colors, font, radius, spacing } from '../theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const { user, services, role } = useApp();
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const matchCat = activeCat === 'all' || s.categoryId === activeCat;
      const matchQuery =
        query.trim().length === 0 ||
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.description.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [services, activeCat, query]);

  const firstName = user.name.split(' ')[0];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <View>
                <Text style={styles.hello}>Olá, {firstName} 👋</Text>
                <View style={styles.locationRow}>
                  <Ionicons name="location" size={14} color={colors.primary} />
                  <Text style={styles.location}>{user.city}</Text>
                  <Ionicons name="chevron-down" size={14} color={colors.textMuted} />
                </View>
              </View>
              <Pressable style={styles.bell}>
                <Ionicons name="notifications-outline" size={22} color={colors.text} />
                <View style={styles.dot} />
              </Pressable>
            </View>

            <View style={styles.searchBar}>
              <Ionicons name="search" size={20} color={colors.textMuted} />
              <TextInput
                placeholder="Buscar serviços perto de você"
                placeholderTextColor={colors.textFaint}
                style={styles.searchInput}
                value={query}
                onChangeText={setQuery}
              />
            </View>

            <View style={styles.banner}>
              <View style={{ flex: 1 }}>
                <Text style={styles.bannerTitle}>
                  {role === 'trabalhador' ? 'Bora fazer uns pila hoje?' : 'Precisa de uma mãozinha?'}
                </Text>
                <Text style={styles.bannerText}>
                  {role === 'trabalhador'
                    ? `${services.length} oportunidades abertas perto de você`
                    : 'Publique seu serviço e receba propostas rapidinho'}
                </Text>
              </View>
              <View style={styles.bannerIcon}>
                <Ionicons name="trending-up" size={28} color={colors.white} />
              </View>
            </View>

            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Categorias</Text>
            </View>
            <FlatList
              data={categories}
              horizontal
              keyExtractor={(c) => c.id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingVertical: spacing.xs }}
              renderItem={({ item }) => (
                <CategoryChip
                  category={item}
                  active={activeCat === item.id}
                  onPress={() => setActiveCat(item.id)}
                />
              )}
            />

            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>
                {activeCat === 'all' ? 'Perto de você' : categories.find((c) => c.id === activeCat)?.label}
              </Text>
              <Text style={styles.count}>{filtered.length} serviços</Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <ServiceCard
            service={item}
            onPress={() => navigation.navigate('ServiceDetail', { serviceId: item.id })}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            title="Nenhum serviço encontrado"
            subtitle="Tente outra categoria ou ajuste a busca."
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  hello: {
    fontSize: font.size.xl,
    fontWeight: font.weight.heavy,
    color: colors.text,
  },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 },
  location: { fontSize: font.size.sm, color: colors.textMuted },
  bell: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  dot: {
    position: 'absolute',
    top: 11,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    height: 50,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, fontSize: font.size.md, color: colors.text },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryDark,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  bannerTitle: {
    fontSize: font.size.lg,
    fontWeight: font.weight.heavy,
    color: colors.white,
    marginBottom: 4,
  },
  bannerText: { fontSize: font.size.sm, color: 'rgba(255,255,255,0.85)' },
  bannerIcon: {
    width: 54,
    height: 54,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: font.size.lg,
    fontWeight: font.weight.bold,
    color: colors.text,
  },
  count: { fontSize: font.size.sm, color: colors.textMuted },
});
