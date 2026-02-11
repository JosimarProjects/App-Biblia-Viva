import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  RefreshControl, Dimensions, Share, Image, ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useSettings } from '../contexts/SettingsContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { getRandomVerse } from '../api/bible';
import { getLastRead } from '../utils/storage';
import LoadingSpinner from '../components/LoadingSpinner';

const { width } = Dimensions.get('window');

// Select banner based on time of day
function getTimeData() {
  const h = new Date().getHours();
  if (h < 5) return {
    greeting: 'Boa madrugada',
    icon: 'moon-outline',
    banner: require('../../assets/banner-night.png'),
    overlay: ['rgba(10,10,46,0.5)', 'rgba(26,26,78,0.3)'],
  };
  if (h < 12) return {
    greeting: 'Bom dia',
    icon: 'sunny-outline',
    banner: require('../../assets/banner-sunrise.png'),
    overlay: ['rgba(27,58,75,0.4)', 'rgba(27,58,75,0.1)'],
  };
  if (h < 18) return {
    greeting: 'Boa tarde',
    icon: 'partly-sunny-outline',
    banner: require('../../assets/banner-olive.png'),
    overlay: ['rgba(27,58,75,0.45)', 'rgba(27,58,75,0.15)'],
  };
  return {
    greeting: 'Boa noite',
    icon: 'moon-outline',
    banner: require('../../assets/banner-night.png'),
    overlay: ['rgba(10,10,46,0.4)', 'rgba(26,26,78,0.2)'],
  };
}

const INSPIRATIONAL = [
  { img: require('../../assets/banner-dove.png'), text: '"O Senhor é meu pastor e nada me faltará"', ref: 'Salmos 23:1' },
  { img: require('../../assets/banner-family.png'), text: '"Ensina a criança no caminho em que deve andar"', ref: 'Provérbios 22:6' },
  { img: require('../../assets/banner-olive.png'), text: '"Eu sou a videira, vós sois os ramos"', ref: 'João 15:5' },
];

export default function HomeScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const { version } = useSettings();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [verse, setVerse] = useState(null);
  const [lastRead, setLastRead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [v, lr] = await Promise.all([getRandomVerse(version), getLastRead()]);
      setVerse(v);
      setLastRead(lr);
    } catch (e) {
      console.warn('HomeScreen error:', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [version]);

  useEffect(() => { loadData(); }, [loadData]);

  if (loading) return <LoadingSpinner />;

  const timeData = getTimeData();
  const verseFav = verse && isFavorite(verse.book?.abbrev?.pt, verse.chapter, verse.number);
  const inspirational = INSPIRATIONAL[Math.floor(Date.now() / 86400000) % INSPIRATIONAL.length];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingBottom: 40 }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadData(); }}
          tintColor={colors.secondary} colors={[colors.secondary]} />
      }
    >
      {/* Hero with Image */}
      <ImageBackground source={timeData.banner} style={styles.hero} resizeMode="cover">
        <LinearGradient colors={timeData.overlay} style={styles.heroOverlay}>
          <View style={styles.heroContent}>
            <View style={styles.greetingRow}>
              <Ionicons name={timeData.icon} size={16} color="#D4A843" />
              <Text style={styles.greetingText}>{timeData.greeting}</Text>
            </View>
            <Text style={styles.heroTitle}>Bíblia{'\n'}Palavra Viva</Text>
            <View style={styles.heroDecor}>
              <View style={styles.heroLine} />
              <Ionicons name="book" size={12} color="#D4A843" />
              <View style={styles.heroLine} />
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>

      {/* Continue Reading */}
      {lastRead && (
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.continueCard, { backgroundColor: colors.card }]}
          onPress={() => navigation.navigate('Reading', {
            abbrev: lastRead.abbrev, bookName: lastRead.bookName,
            chapter: lastRead.chapter, totalChapters: lastRead.totalChapters,
          })}
        >
          <View style={[styles.continueIcon, { backgroundColor: colors.secondary + '18' }]}>
            <Ionicons name="bookmark" size={22} color={colors.secondary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.continueLabel, { color: colors.textSecondary }]}>Continuar lendo</Text>
            <Text style={[styles.continueBook, { color: colors.text }]}>
              {lastRead.bookName} - Capítulo {lastRead.chapter}
            </Text>
          </View>
          <View style={[styles.continueArrow, { backgroundColor: colors.secondary }]}>
            <Ionicons name="arrow-forward" size={18} color="#FFF" />
          </View>
        </TouchableOpacity>
      )}

      {/* Verse of the Day */}
      {verse && (
        <View style={styles.verseSection}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIcon, { backgroundColor: colors.secondary + '15' }]}>
              <Ionicons name="sparkles" size={16} color={colors.secondary} />
            </View>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Versículo do Dia</Text>
          </View>

          <View style={[styles.verseCard, { backgroundColor: colors.card }]}>
            <View style={[styles.verseAccent, { backgroundColor: colors.secondary }]} />
            <View style={styles.verseContent}>
              <Text style={[styles.verseQuote, { color: colors.secondary }]}>"</Text>
              <Text style={[styles.verseText, { color: colors.text }]}>{verse.text}</Text>
              <Text style={[styles.verseRef, { color: colors.secondary }]}>
                — {verse.book?.name} {verse.chapter}:{verse.number}
              </Text>
              <View style={styles.verseActions}>
                <TouchableOpacity
                  style={[styles.verseBtn, { backgroundColor: colors.background }]}
                  onPress={() => {
                    if (verseFav) removeFavorite(`${verse.book?.abbrev?.pt}-${verse.chapter}-${verse.number}`);
                    else addFavorite(verse);
                  }}
                >
                  <Ionicons name={verseFav ? 'heart' : 'heart-outline'} size={18}
                    color={verseFav ? colors.error : colors.textSecondary} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.verseBtn, { backgroundColor: colors.background }]}
                  onPress={() => Share.share({
                    message: `"${verse.text}"\n\n${verse.book?.name} ${verse.chapter}:${verse.number}\n\n- Bíblia Palavra Viva`,
                  })}
                >
                  <Ionicons name="share-social-outline" size={18} color={colors.textSecondary} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.verseBtn, { backgroundColor: colors.background }]}
                  onPress={() => { setRefreshing(true); loadData(); }}
                >
                  <Ionicons name="refresh-outline" size={18} color={colors.textSecondary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* Inspirational Image Banner */}
      <View style={styles.inspireSection}>
        <View style={styles.sectionHeader}>
          <View style={[styles.sectionIcon, { backgroundColor: '#E74C3C20' }]}>
            <Ionicons name="heart" size={16} color="#E74C3C" />
          </View>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Inspiração</Text>
        </View>

        <ImageBackground
          source={inspirational.img}
          style={styles.inspireCard}
          imageStyle={styles.inspireImage}
          resizeMode="cover"
        >
          <LinearGradient
            colors={['rgba(27,58,75,0.6)', 'rgba(27,58,75,0.85)']}
            style={styles.inspireOverlay}
          >
            <Text style={styles.inspireText}>{inspirational.text}</Text>
            <Text style={styles.inspireRef}>{inspirational.ref}</Text>
          </LinearGradient>
        </ImageBackground>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity
          style={[styles.quickCard, { backgroundColor: colors.card }]}
          onPress={() => navigation.navigate('BíbliaTab')}
        >
          <LinearGradient colors={['#1B3A4B', '#2C5F7A']} style={styles.quickIconBg}>
            <Ionicons name="book-outline" size={24} color="#FFF" />
          </LinearGradient>
          <Text style={[styles.quickLabel, { color: colors.text }]}>Ler a{'\n'}Bíblia</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.quickCard, { backgroundColor: colors.card }]}
          onPress={() => navigation.navigate('Busca')}
        >
          <LinearGradient colors={['#D4A843', '#B8922F']} style={styles.quickIconBg}>
            <Ionicons name="search-outline" size={24} color="#FFF" />
          </LinearGradient>
          <Text style={[styles.quickLabel, { color: colors.text }]}>Buscar{'\n'}Versículo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.quickCard, { backgroundColor: colors.card }]}
          onPress={() => navigation.navigate('Favoritos')}
        >
          <LinearGradient colors={['#E74C3C', '#C0392B']} style={styles.quickIconBg}>
            <Ionicons name="heart-outline" size={24} color="#FFF" />
          </LinearGradient>
          <Text style={[styles.quickLabel, { color: colors.text }]}>Meus{'\n'}Favoritos</Text>
        </TouchableOpacity>
      </View>

      {/* Angel Banner */}
      <View style={styles.angelSection}>
        <ImageBackground
          source={require('../../assets/banner-angel.png')}
          style={styles.angelBanner}
          imageStyle={{ borderRadius: 20 }}
          resizeMode="cover"
        >
          <LinearGradient
            colors={['transparent', 'rgba(27,58,75,0.75)']}
            style={styles.angelOverlay}
          >
            <Text style={styles.angelText}>
              "A Palavra de Deus é viva e eficaz"
            </Text>
            <Text style={styles.angelRef}>Hebreus 4:12</Text>
          </LinearGradient>
        </ImageBackground>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { height: 220 },
  heroOverlay: {
    flex: 1, paddingTop: 55, paddingBottom: 30, paddingHorizontal: 24,
    borderBottomLeftRadius: 30, borderBottomRightRadius: 30, overflow: 'hidden',
  },
  heroContent: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  greetingRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  greetingText: { color: '#D4A843', fontSize: 15, fontWeight: '500' },
  heroTitle: {
    color: '#FFFFFF', fontSize: 30, fontWeight: '800',
    textAlign: 'center', lineHeight: 38, letterSpacing: -0.5,
    textShadowColor: 'rgba(0,0,0,0.3)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4,
  },
  heroDecor: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10, opacity: 0.6 },
  heroLine: { width: 35, height: 1.5, borderRadius: 1, backgroundColor: '#D4A843' },

  continueCard: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 20,
    marginTop: -18, padding: 16, borderRadius: 16,
    elevation: 6, shadowColor: '#000', shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12, shadowRadius: 8,
  },
  continueIcon: {
    width: 46, height: 46, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 14,
  },
  continueLabel: { fontSize: 12, fontWeight: '500', textTransform: 'uppercase', letterSpacing: 0.5 },
  continueBook: { fontSize: 16, fontWeight: '700', marginTop: 2 },
  continueArrow: { width: 36, height: 36, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },

  verseSection: { marginTop: 24, paddingHorizontal: 20 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  sectionIcon: { width: 32, height: 32, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: '700' },

  verseCard: {
    borderRadius: 18, overflow: 'hidden', flexDirection: 'row',
    elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 6,
  },
  verseAccent: { width: 5 },
  verseContent: { flex: 1, padding: 18 },
  verseQuote: { fontSize: 38, fontWeight: '300', lineHeight: 42, marginBottom: -12 },
  verseText: { fontSize: 16, lineHeight: 26, fontStyle: 'italic' },
  verseRef: { fontSize: 14, fontWeight: '700', marginTop: 12 },
  verseActions: { flexDirection: 'row', gap: 10, marginTop: 14 },
  verseBtn: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },

  inspireSection: { marginTop: 24, paddingHorizontal: 20 },
  inspireCard: { borderRadius: 18, overflow: 'hidden', height: 170 },
  inspireImage: { borderRadius: 18 },
  inspireOverlay: {
    flex: 1, justifyContent: 'flex-end', padding: 20, borderRadius: 18,
  },
  inspireText: {
    color: '#FFF', fontSize: 17, fontWeight: '600', fontStyle: 'italic', lineHeight: 24,
    textShadowColor: 'rgba(0,0,0,0.4)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 3,
  },
  inspireRef: { color: '#D4A843', fontSize: 13, fontWeight: '700', marginTop: 8 },

  quickActions: { flexDirection: 'row', paddingHorizontal: 20, marginTop: 24, gap: 12 },
  quickCard: {
    flex: 1, alignItems: 'center', paddingVertical: 18, borderRadius: 18,
    elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4,
  },
  quickIconBg: { width: 50, height: 50, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  quickLabel: { fontSize: 13, fontWeight: '600', textAlign: 'center', lineHeight: 18 },

  angelSection: { paddingHorizontal: 20, marginTop: 24 },
  angelBanner: { width: '100%', height: 200, borderRadius: 20, overflow: 'hidden' },
  angelOverlay: {
    flex: 1, justifyContent: 'flex-end', padding: 20, borderRadius: 20,
  },
  angelText: {
    color: '#FFF', fontSize: 18, fontWeight: '700', fontStyle: 'italic',
    textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4,
  },
  angelRef: { color: '#D4A843', fontSize: 13, fontWeight: '700', marginTop: 6 },
});
