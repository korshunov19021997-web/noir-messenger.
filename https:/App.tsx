
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';

const COLORS = {
  background: '#080D19',
  panel: '#14243D',
  blue: '#267BDE',
  silver: '#C7D9F5',
  muted: '#8292AA',
  white: '#F4F7FC',
};

const chats = [
  { name: 'Alexander', message: 'Добро пожаловать в NOIR', time: '19:42', icon: 'A' },
  { name: 'NOIR AI', message: 'Чем могу помочь?', time: '18:30', icon: '✦' },
  { name: 'Друзья', message: 'Увидимся вечером!', time: '17:15', icon: '◉' },
];

export default function App() {
  const [tab, setTab] = useState('Чаты');
  const [search, setSearch] = useState('');

  const tabs = ['Чаты', 'Моменты', 'Журнал', 'Игры', 'Профиль'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>NOIR</Text>
          <Text style={styles.subtitle}>BEYOND COMMUNICATION</Text>
        </View>
        <TouchableOpacity style={styles.avatar}>
          <Text style={styles.avatarText}>N</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.welcome}>
        <Text style={styles.heading}>Твой мир. Твоя связь.</Text>
        <Text style={styles.description}>Общение нового поколения.</Text>
      </View>

      <View style={styles.tabs}>
        {tabs.map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setTab(item)}
            style={[styles.tab, tab === item && styles.activeTab]}
          >
            <Text style={[styles.tabText, tab === item && styles.activeTabText]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {tab === 'Чаты' && (
          <>
            <Text style={styles.sectionTitle}>Сообщения</Text>
            <TextInput
              style={styles.search}
              placeholder="Поиск..."
              placeholderTextColor={COLORS.muted}
              value={search}
              onChangeText={setSearch}
            />
            {chats
              .filter((chat) =>
                (chat.name + chat.message).toLowerCase().includes(search.toLowerCase())
              )
              .map((chat) => (
                <TouchableOpacity key={chat.name} style={styles.chat}>
                  <View style={styles.chatAvatar}>
                    <Text style={styles.chatAvatarText}>{chat.icon}</Text>
                  </View>
                  <View style={styles.chatInfo}>
                    <Text style={styles.chatName}>{chat.name}</Text>
                    <Text style={styles.chatMessage}>{chat.message}</Text>
                  </View>
                  <Text style={styles.time}>{chat.time}</Text>
                </TouchableOpacity>
              ))}
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>＋ Новый чат</Text>
            </TouchableOpacity>
          </>
        )}

        {tab === 'Моменты' && (
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>◉</Text>
            <Text style={styles.sectionTitle}>NOIR MOMENTS</Text>
            <Text style={styles.description}>Видеоистории до 90 секунд.</Text>
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>＋ Создать момент</Text>
            </TouchableOpacity>
          </View>
        )}

        {tab === 'Журнал' && (
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>▤</Text>
            <Text style={styles.sectionTitle}>NOIR JOURNAL</Text>
            <Text style={styles.description}>Твои мысли, фото и публикации.</Text>
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>＋ Новая публикация</Text>
            </TouchableOpacity>
          </View>
        )}

        {tab === 'Игры' && (
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>♟</Text>
            <Text style={styles.sectionTitle}>NOIR PLAY</Text>
            <Text style={styles.description}>Игры, задания и достижения.</Text>
          </View>
        )}

        {tab === 'Профиль' && (
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>N</Text>
            <Text style={styles.sectionTitle}>Твой профиль NOIR</Text>
            <Text style={styles.description}>Настройки · Язык · Безопасность · NOIR POINTS</Text>
          </View>
        )}

        <View style={styles.aiCard}>
          <Text style={styles.aiTitle}>✦ NOIR AI</Text>
          <Text style={styles.aiText}>Твой интеллектуальный помощник.</Text>
        </View>

        <Text style={styles.footer}>NOIR · YOUR WORLD. YOUR CONNECTION.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: { color: COLORS.white, fontSize: 32, fontWeight: '800', letterSpacing: 7 },
  subtitle: { color: COLORS.muted, fontSize: 9, letterSpacing: 2, marginTop: 4 },
  avatar: {
    width: 43, height: 43, borderRadius: 22,
    backgroundColor: COLORS.panel, borderWidth: 1,
    borderColor: COLORS.silver, alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: COLORS.silver, fontSize: 20, fontWeight: '700' },
  welcome: { paddingHorizontal: 22, paddingVertical: 18 },
  heading: { color: COLORS.white, fontSize: 25, fontWeight: '700' },
  description: { color: COLORS.muted, fontSize: 14, marginTop: 8 },
  tabs: {
    flexDirection: 'row', justifyContent: 'space-around',
    borderBottomWidth: 1, borderTopWidth: 1,
    borderColor: '#26364D',
  },
  tab: { paddingVertical: 15, paddingHorizontal: 5 },
  activeTab: { borderBottomWidth: 2, borderBottomColor: COLORS.blue },
  tabText: { color: COLORS.muted, fontSize: 11 },
  activeTabText: { color: COLORS.silver, fontWeight: '700' },
  content: { padding: 20, paddingBottom: 40 },
  sectionTitle: { color: COLORS.white, fontSize: 21, fontWeight: '700', marginBottom: 16 },
  search: {
    backgroundColor: COLORS.panel, borderRadius: 12, padding: 14,
    color: COLORS.white, marginBottom: 14,
  },
  chat: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 15, borderBottomWidth: 1, borderColor: '#1C2A40',
  },
  chatAvatar: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: COLORS.panel, borderWidth: 1,
    borderColor: '#49658C', alignItems: 'center', justifyContent: 'center',
  },
  chatAvatarText: { color: COLORS.silver, fontSize: 20, fontWeight: '700' },
  chatInfo: { flex: 1, marginLeft: 13 },
  chatName: { color: COLORS.white, fontSize: 15, fontWeight: '600' },
  chatMessage: { color: COLORS.muted, fontSize: 12, marginTop: 5 },
  time: { color: COLORS.muted, fontSize: 10 },
  primaryButton: {
    backgroundColor: COLORS.blue, borderRadius: 13,
    padding: 15, alignItems: 'center', marginTop: 20,
  },
  primaryButtonText: { color: 'white', fontWeight: '700', fontSize: 14 },
  feature: {
    backgroundColor: COLORS.panel, borderRadius: 18,
    padding: 24, alignItems: 'center', marginTop: 10,
  },
  featureIcon: { color: COLORS.silver, fontSize: 42, marginBottom: 15 },
  aiCard: {
    backgroundColor: '#101D32', borderRadius: 16,
    borderWidth: 1, borderColor: '#345A8A', padding: 18, marginTop: 25,
  },
  aiTitle: { color: COLORS.silver, fontSize: 17, fontWeight: '700' },
  aiText: { color: COLORS.muted, fontSize: 13, marginTop: 7 },
  footer: { color: '#53647D', fontSize: 9, textAlign: 'center', marginTop: 28 },
});
