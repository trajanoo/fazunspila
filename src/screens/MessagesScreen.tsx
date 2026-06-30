import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from '../components/Avatar';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../navigation/types';
import { colors, font, radius, spacing } from '../theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function MessagesScreen() {
  const navigation = useNavigation<Nav>();
  const { conversations } = useApp();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.head}>
        <Text style={styles.heading}>Mensagens</Text>
      </View>
      <FlatList
        data={conversations}
        keyExtractor={(c) => c.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]}
            onPress={() => navigation.navigate('Chat', { conversationId: item.id })}
          >
            <Avatar uri={item.withUser.avatar} size={54} verified={item.withUser.verified} />
            <View style={styles.body}>
              <View style={styles.topLine}>
                <Text style={styles.name}>{item.withUser.name}</Text>
                <Text style={styles.time}>{item.lastTime}</Text>
              </View>
              <Text style={styles.service} numberOfLines={1}>
                {item.serviceTitle}
              </Text>
              <View style={styles.bottomLine}>
                <Text
                  style={[styles.preview, item.unread > 0 && styles.previewUnread]}
                  numberOfLines={1}
                >
                  {item.lastMessage}
                </Text>
                {item.unread > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.unread}</Text>
                  </View>
                )}
              </View>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <EmptyState
            icon="chatbubbles-outline"
            title="Sem conversas ainda"
            subtitle="Quando você negociar um serviço, o papo aparece aqui."
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  head: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm, paddingBottom: spacing.sm },
  heading: { fontSize: font.size.xxl, fontWeight: font.weight.heavy, color: colors.text },
  list: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md },
  body: { flex: 1, marginLeft: spacing.md },
  topLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: font.size.md, fontWeight: font.weight.bold, color: colors.text },
  time: { fontSize: font.size.xs, color: colors.textFaint },
  service: { fontSize: font.size.xs, color: colors.primary, fontWeight: font.weight.semibold, marginTop: 2 },
  bottomLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 3 },
  preview: { flex: 1, fontSize: font.size.sm, color: colors.textMuted },
  previewUnread: { color: colors.text, fontWeight: font.weight.semibold },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginLeft: spacing.sm,
  },
  badgeText: { color: colors.white, fontSize: font.size.xs, fontWeight: font.weight.bold },
  sep: { height: 1, backgroundColor: colors.border, marginLeft: 66 },
});
