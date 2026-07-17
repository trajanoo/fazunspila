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
  const { user, services } = useApp();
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
                <Text style={styles.hello}>Trampos perto de</Text>
                <Pressable style={styles.locationRow}>
                  <Text style={styles.location}>{user.city.split(',')[0]}</Text>
                  <Ionicons name="chevron-down" size={16} color={colors.textMuted} />
                </Pressable>
              </View>
              <Pressable style={styles.bell}>
                <Ionicons name="notifications-outline" size={22} color={colors.text} />
                <View style={styles.dot} />
              </Pressable>
            </View>

            <View style={styles.searchBar}>
              <Ionicons name="search" size={20} color={colors.textMuted} />
              <TextInput
                placeholder="Busca por trampo ou bairro"
                placeholderTextColor={colors.textFaint}
                style={styles.searchInput}
                value={query}
                onChangeText={setQuery}
              />
            </View>

            <FlatList
              data={categories}
              horizontal
              keyExtractor={(c) => c.id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingTop: spacing.lg, paddingBottom: spacing.xs }}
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
                {activeCat === 'all' ? 'Abertos agora' : categories.find((c) => c.id === activeCat)?.label}
              </Text>
              <Text style={styles.count}>
                {filtered.length === 1 ? '1 trampo' : `${filtered.length} trampos`}
              </Text>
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
            title="Nada por aqui"
            subtitle="Muda a categoria ou busca outra coisa."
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
    fontSize: font.size.sm,
    color: colors.textMuted,
  },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  location: {
    fontSize: font.size.xl,
    fontWeight: font.weight.heavy,
    color: colors.text,
  },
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
