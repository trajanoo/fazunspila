import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from '../components/Avatar';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../navigation/types';
import { Message } from '../types';
import { colors, font, radius, shadow, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Chat'>;

export default function ChatScreen({ route, navigation }: Props) {
  const { conversationId } = route.params;
  const { conversations, sendMessage } = useApp();
  const conversation = conversations.find((c) => c.id === conversationId);
  const [text, setText] = useState('');
  const listRef = useRef<FlatList<Message>>(null);

  if (!conversation) return null;

  function handleSend() {
    if (!text.trim()) return;
    sendMessage(conversationId, text.trim());
    setText('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 80);
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.back}>
          <Ionicons name="chevron-back" size={26} color={colors.text} />
        </Pressable>
        <Avatar uri={conversation.withUser.avatar} size={40} verified={conversation.withUser.verified} />
        <View style={{ flex: 1, marginLeft: spacing.sm }}>
          <Text style={styles.name}>{conversation.withUser.name}</Text>
          <Text style={styles.online}>online agora</Text>
        </View>
        <Pressable hitSlop={10} style={styles.iconBtn}>
          <Ionicons name="call-outline" size={20} color={colors.primary} />
        </Pressable>
      </View>

      <View style={styles.serviceBanner}>
        <Ionicons name="briefcase-outline" size={16} color={colors.primaryDark} />
        <Text style={styles.serviceText} numberOfLines={1}>
          {conversation.serviceTitle}
        </Text>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}
      >
        <FlatList
          ref={listRef}
          data={conversation.messages}
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.messages}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
          renderItem={({ item }) => (
            <View style={[styles.bubbleRow, item.fromMe ? styles.rowRight : styles.rowLeft]}>
              <View style={[styles.bubble, item.fromMe ? styles.bubbleMe : styles.bubbleThem]}>
                <Text style={[styles.msgText, item.fromMe && { color: colors.white }]}>
                  {item.text}
                </Text>
                <Text style={[styles.msgTime, item.fromMe && { color: 'rgba(255,255,255,0.7)' }]}>
                  {item.time}
                </Text>
              </View>
            </View>
          )}
        />

        <View style={styles.inputBar}>
          <Pressable style={styles.attach} hitSlop={8}>
            <Ionicons name="add" size={24} color={colors.textMuted} />
          </Pressable>
          <TextInput
            style={styles.input}
            placeholder="Escreva uma mensagem..."
            placeholderTextColor={colors.textFaint}
            value={text}
            onChangeText={setText}
            multiline
          />
          <Pressable
            style={[styles.send, !text.trim() && { opacity: 0.4 }]}
            onPress={handleSend}
            disabled={!text.trim()}
          >
            <Ionicons name="send" size={18} color={colors.white} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  back: { padding: 4, marginRight: 2 },
  name: { fontSize: font.size.md, fontWeight: font.weight.bold, color: colors.text },
  online: { fontSize: font.size.xs, color: colors.primary },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  serviceText: { fontSize: font.size.sm, color: colors.primaryDark, fontWeight: font.weight.semibold, flex: 1 },
  messages: { padding: spacing.lg, gap: spacing.sm },
  bubbleRow: { flexDirection: 'row' },
  rowLeft: { justifyContent: 'flex-start' },
  rowRight: { justifyContent: 'flex-end' },
  bubble: { maxWidth: '78%', paddingHorizontal: spacing.md, paddingVertical: spacing.sm + 2, borderRadius: radius.lg },
  bubbleThem: { backgroundColor: colors.card, borderBottomLeftRadius: 4, ...shadow.soft },
  bubbleMe: { backgroundColor: colors.primary, borderBottomRightRadius: 4 },
  msgText: { fontSize: font.size.md, color: colors.text, lineHeight: 21 },
  msgTime: { fontSize: 10, color: colors.textFaint, alignSelf: 'flex-end', marginTop: 3 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? spacing.lg : spacing.sm,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.sm,
  },
  attach: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    maxHeight: 110,
    minHeight: 40,
    backgroundColor: colors.bg,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: Platform.OS === 'ios' ? 10 : 8,
    paddingBottom: Platform.OS === 'ios' ? 10 : 8,
    fontSize: font.size.md,
    color: colors.text,
  },
  send: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
