import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import Logo from '../components/Logo';
import { useApp } from '../context/AppContext';
import { Role } from '../types';
import { colors, font, radius, shadow, spacing } from '../theme';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const options: { role: Role; title: string; subtitle: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  {
    role: 'trabalhador',
    title: 'Quero trabalhar',
    subtitle: 'Encontrar serviços e fazer uma renda extra',
    icon: 'briefcase',
  },
  {
    role: 'cliente',
    title: 'Preciso de um serviço',
    subtitle: 'Publicar um trampo e contratar alguém',
    icon: 'megaphone',
  },
];

export default function OnboardingScreen({ navigation }: Props) {
  const { role, setRole } = useApp();
  const [selected, setSelected] = useState<Role>(role);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Logo size={30} />
        </View>

        <View style={styles.hero}>
          <Text style={styles.title}>Bora fazer{'\n'}uns pila? 💸</Text>
          <Text style={styles.subtitle}>
            O app que conecta quem precisa de um serviço rápido a quem quer uma renda extra. Simples,
            perto de você e na conversa.
          </Text>
        </View>

        <Text style={styles.question}>Como você quer começar?</Text>

        <View style={{ gap: spacing.md }}>
          {options.map((opt) => {
            const active = selected === opt.role;
            return (
              <Pressable
                key={opt.role}
                onPress={() => setSelected(opt.role)}
                style={[styles.option, active && styles.optionActive]}
              >
                <View style={[styles.optionIcon, active && styles.optionIconActive]}>
                  <Ionicons name={opt.icon} size={24} color={active ? colors.white : colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.optionTitle}>{opt.title}</Text>
                  <Text style={styles.optionSubtitle}>{opt.subtitle}</Text>
                </View>
                <Ionicons
                  name={active ? 'radio-button-on' : 'radio-button-off'}
                  size={22}
                  color={active ? colors.primary : colors.borderStrong}
                />
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Começar"
          icon="arrow-forward"
          onPress={() => {
            setRole(selected);
            navigation.replace('Tabs', { screen: 'Inicio' });
          }}
        />
        <Text style={styles.terms}>
          Ao continuar, você concorda com os Termos de Uso e a Política de Privacidade.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xl },
  header: { paddingTop: spacing.lg, marginBottom: spacing.xxl },
  hero: { marginBottom: spacing.xxl },
  title: {
    fontSize: font.size.huge,
    fontWeight: font.weight.heavy,
    color: colors.text,
    lineHeight: 38,
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: font.size.md,
    color: colors.textMuted,
    lineHeight: 23,
  },
  question: {
    fontSize: font.size.md,
    fontWeight: font.weight.bold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    gap: spacing.md,
  },
  optionActive: {
    borderColor: colors.primary,
    ...shadow.soft,
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionIconActive: { backgroundColor: colors.primary },
  optionTitle: {
    fontSize: font.size.md,
    fontWeight: font.weight.bold,
    color: colors.text,
  },
  optionSubtitle: {
    fontSize: font.size.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  footer: { paddingHorizontal: spacing.xl, paddingTop: spacing.md },
  terms: {
    fontSize: font.size.xs,
    color: colors.textFaint,
    textAlign: 'center',
    marginTop: spacing.md,
    lineHeight: 16,
  },
});
