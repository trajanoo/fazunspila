import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryChip from '../components/CategoryChip';
import EmptyState from '../components/EmptyState';
import ServiceCard from '../components/ServiceCard';
import { categories } from '../data/mock';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../navigation/types';
import { colors, font, radius, spacing } from '../theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Sort = 'recentes' | 'perto' | 'valor';

const priceFilters = [
  { id: 'any', label: 'Qualquer valor', max: Infinity },
  { id: 'lt100', label: 'Até R$100', max: 100 },
  { id: 'lt200', label: 'Até R$200', max: 200 },
];

const sorts: { id: Sort; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: 'recentes', label: 'Recentes', icon: 'time-outline' },
  { id: 'perto', label: 'Mais perto', icon: 'navigate-outline' },
  { id: 'valor', label: 'Maior valor', icon: 'cash-outline' },
];

export default function SearchScreen() {
  const navigation = useNavigation<Nav>();
  const { services } = useApp();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');
  const [price, setPrice] = useState('any');
  const [urgentOnly, setUrgentOnly] = useState(false);
  const [sort, setSort] = useState<Sort>('recentes');

  const results = useMemo(() => {
    const maxPrice = priceFilters.find((p) => p.id === price)?.max ?? Infinity;
    let list = services.filter((s) => {
      const matchCat = cat === 'all' || s.categoryId === cat;
      const matchQuery =
        query.trim().length === 0 || s.title.toLowerCase().includes(query.toLowerCase());
      const matchPrice = s.price <= maxPrice;
      const matchUrgent = !urgentOnly || s.urgent;
      return matchCat && matchQuery && matchPrice && matchUrgent;
    });
    if (sort === 'perto') list = [...list].sort((a, b) => a.distanceKm - b.distanceKm);
    if (sort === 'valor') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [services, query, cat, price, urgentOnly, sort]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.head}>
        <Text style={styles.heading}>Buscar</Text>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={colors.textMuted} />
          <TextInput
            placeholder="Trampo, categoria, bairro..."
            placeholderTextColor={colors.textFaint}
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={colors.textFaint} />
            </Pressable>
          )}
        </View>
      </View>

      <FlatList
        data={results}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}
            >
              {categories.map((c) => (
                <CategoryChip
                  key={c.id}
                  category={c}
                  active={cat === c.id}
                  onPress={() => setCat(c.id)}
                />
              ))}
            </ScrollView>

            <Text style={styles.filterLabel}>Faixa de valor</Text>
            <View style={styles.pillRow}>
              {priceFilters.map((p) => (
                <Pressable
                  key={p.id}
                  onPress={() => setPrice(p.id)}
                  style={[styles.pill, price === p.id && styles.pillActive]}
                >
                  <Text style={[styles.pillText, price === p.id && styles.pillTextActive]}>
                    {p.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.filterLabel}>Ordenar por</Text>
            <View style={styles.pillRow}>
              {sorts.map((s) => (
                <Pressable
                  key={s.id}
                  onPress={() => setSort(s.id)}
                  style={[styles.pill, sort === s.id && styles.pillActive]}
                >
                  <Ionicons
                    name={s.icon}
                    size={14}
                    color={sort === s.id ? colors.white : colors.textMuted}
                    style={{ marginRight: 5 }}
                  />
                  <Text style={[styles.pillText, sort === s.id && styles.pillTextActive]}>
                    {s.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Pressable style={styles.switchRow} onPress={() => setUrgentOnly((v) => !v)}>
              <View style={styles.switchLabel}>
                <Ionicons name="flame" size={18} color={colors.accent} />
                <Text style={styles.switchText}>Só urgentes</Text>
              </View>
              <View style={[styles.switch, urgentOnly && styles.switchOn]}>
                <View style={[styles.knob, urgentOnly && styles.knobOn]} />
              </View>
            </Pressable>

            <Text style={styles.results}>
              {results.length === 1 ? '1 trampo encontrado' : `${results.length} trampos encontrados`}
            </Text>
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
            title="Nada com esses filtros"
            subtitle="Afrouxa o valor ou tira o filtro de urgente."
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  head: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm, paddingBottom: spacing.sm },
  heading: {
    fontSize: font.size.xxl,
    fontWeight: font.weight.heavy,
    color: colors.text,
    marginBottom: spacing.md,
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
  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
  filterRow: { paddingVertical: spacing.sm },
  filterLabel: {
    fontSize: font.size.sm,
    fontWeight: font.weight.bold,
    color: colors.text,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pillActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  pillText: { fontSize: font.size.sm, color: colors.textMuted, fontWeight: font.weight.medium },
  pillTextActive: { color: colors.white, fontWeight: font.weight.semibold },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    backgroundColor: colors.card,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  switchLabel: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  switchText: { fontSize: font.size.md, color: colors.text, fontWeight: font.weight.medium },
  switch: {
    width: 46,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.borderStrong,
    padding: 3,
    justifyContent: 'center',
  },
  switchOn: { backgroundColor: colors.primary },
  knob: { width: 22, height: 22, borderRadius: 11, backgroundColor: colors.white },
  knobOn: { alignSelf: 'flex-end' },
  results: {
    fontSize: font.size.sm,
    color: colors.textMuted,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
});
