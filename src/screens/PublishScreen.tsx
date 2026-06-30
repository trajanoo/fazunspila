import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { categories } from '../data/mock';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../navigation/types';
import { colors, font, radius, spacing } from '../theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const deadlines = ['Hoje', 'Esta semana', 'Sem pressa'];
const pickableCats = categories.filter((c) => c.id !== 'all');

export default function PublishScreen() {
  const navigation = useNavigation<Nav>();
  const { addService } = useApp();

  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [cat, setCat] = useState('');
  const [price, setPrice] = useState('');
  const [negotiable, setNegotiable] = useState(true);
  const [deadline, setDeadline] = useState('Esta semana');
  const [location, setLocation] = useState('');
  const [done, setDone] = useState(false);

  const valid = title.trim() && desc.trim() && cat && price.trim() && location.trim();

  function handlePublish() {
    if (!valid) return;
    addService({
      title: title.trim(),
      description: desc.trim(),
      categoryId: cat,
      price: Number(price.replace(/[^0-9]/g, '')) || 0,
      negotiable,
      deadline,
      location: location.trim(),
    });
    setDone(true);
  }

  function reset() {
    setTitle('');
    setDesc('');
    setCat('');
    setPrice('');
    setLocation('');
    setNegotiable(true);
    setDeadline('Esta semana');
    setDone(false);
  }

  if (done) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.successWrap}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark" size={48} color={colors.white} />
          </View>
          <Text style={styles.successTitle}>Serviço publicado! 🎉</Text>
          <Text style={styles.successText}>
            Seu serviço já está no ar. Agora é só aguardar as propostas chegarem no chat.
          </Text>
          <View style={{ height: spacing.xl }} />
          <Button
            title="Ver no início"
            icon="home"
            onPress={() => {
              reset();
              navigation.navigate('Tabs', { screen: 'Inicio' });
            }}
          />
          <Button title="Publicar outro" variant="outline" onPress={reset} style={{ marginTop: spacing.md }} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.heading}>Publicar serviço</Text>
          <Text style={styles.sub}>Descreva o que você precisa. Quanto mais detalhes, melhor!</Text>

          <Text style={styles.label}>Título do serviço</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Montar uma estante"
            placeholderTextColor={colors.textFaint}
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.label}>Descrição</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="Conte os detalhes: tamanho, material, o que já tem em casa..."
            placeholderTextColor={colors.textFaint}
            value={desc}
            onChangeText={setDesc}
            multiline
            textAlignVertical="top"
          />

          <Text style={styles.label}>Categoria</Text>
          <View style={styles.catGrid}>
            {pickableCats.map((c) => {
              const active = cat === c.id;
              return (
                <Pressable
                  key={c.id}
                  onPress={() => setCat(c.id)}
                  style={[styles.catItem, active && styles.catItemActive]}
                >
                  <Ionicons
                    name={c.icon as keyof typeof Ionicons.glyphMap}
                    size={16}
                    color={active ? colors.white : colors.primary}
                  />
                  <Text style={[styles.catText, active && { color: colors.white }]}>{c.label}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.label}>Valor oferecido</Text>
          <View style={styles.priceRow}>
            <View style={styles.priceInputWrap}>
              <Text style={styles.currency}>R$</Text>
              <TextInput
                style={styles.priceInput}
                placeholder="0"
                placeholderTextColor={colors.textFaint}
                value={price}
                onChangeText={(t) => setPrice(t.replace(/[^0-9]/g, ''))}
                keyboardType="number-pad"
              />
            </View>
            <Pressable
              style={[styles.negToggle, negotiable && styles.negToggleOn]}
              onPress={() => setNegotiable((v) => !v)}
            >
              <Ionicons
                name={negotiable ? 'checkmark-circle' : 'ellipse-outline'}
                size={18}
                color={negotiable ? colors.primary : colors.textFaint}
              />
              <Text style={[styles.negText, negotiable && { color: colors.primaryDark }]}>
                Negociável
              </Text>
            </Pressable>
          </View>

          <Text style={styles.label}>Prazo</Text>
          <View style={styles.pillRow}>
            {deadlines.map((d) => (
              <Pressable
                key={d}
                onPress={() => setDeadline(d)}
                style={[styles.pill, deadline === d && styles.pillActive]}
              >
                <Text style={[styles.pillText, deadline === d && styles.pillTextActive]}>{d}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>Localização</Text>
          <View style={styles.input}>
            <View style={styles.locRow}>
              <Ionicons name="location-outline" size={20} color={colors.textMuted} />
              <TextInput
                style={styles.locInput}
                placeholder="Bairro ou referência"
                placeholderTextColor={colors.textFaint}
                value={location}
                onChangeText={setLocation}
              />
            </View>
          </View>

          <View style={{ height: spacing.xl }} />
          <Button title="Publicar serviço" icon="rocket" onPress={handlePublish} disabled={!valid} />
          {!valid && <Text style={styles.hint}>Preencha todos os campos para publicar.</Text>}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm, paddingBottom: spacing.xxl },
  heading: { fontSize: font.size.xxl, fontWeight: font.weight.heavy, color: colors.text },
  sub: { fontSize: font.size.sm, color: colors.textMuted, marginTop: 4, marginBottom: spacing.lg },
  label: {
    fontSize: font.size.sm,
    fontWeight: font.weight.bold,
    color: colors.text,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    fontSize: font.size.md,
    color: colors.text,
  },
  textarea: { height: 110, paddingTop: 14 },
  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  catItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 1,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catItemActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  catText: { fontSize: font.size.sm, color: colors.text, fontWeight: font.weight.medium },
  priceRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  priceInputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    height: 52,
  },
  currency: { fontSize: font.size.lg, fontWeight: font.weight.bold, color: colors.textMuted, marginRight: 6 },
  priceInput: { flex: 1, fontSize: font.size.xl, fontWeight: font.weight.bold, color: colors.text },
  negToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    height: 52,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  negToggleOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  negText: { fontSize: font.size.sm, color: colors.textMuted, fontWeight: font.weight.semibold },
  pillRow: { flexDirection: 'row', gap: spacing.sm },
  pill: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pillActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  pillText: { fontSize: font.size.sm, color: colors.textMuted, fontWeight: font.weight.medium },
  pillTextActive: { color: colors.white, fontWeight: font.weight.semibold },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  locInput: { flex: 1, fontSize: font.size.md, color: colors.text },
  hint: { fontSize: font.size.xs, color: colors.textFaint, textAlign: 'center', marginTop: spacing.md },
  successWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xl },
  successIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  successTitle: { fontSize: font.size.xxl, fontWeight: font.weight.heavy, color: colors.text },
  successText: {
    fontSize: font.size.md,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
    lineHeight: 22,
  },
});
