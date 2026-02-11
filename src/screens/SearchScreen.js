import React, { useState, useCallback } from 'react';
import {
  View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Share,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useSettings } from '../contexts/SettingsContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { searchVerses } from '../api/bible';
import LoadingSpinner from '../components/LoadingSpinner';

function highlightText(text, query) {
  if (!query) return [{ text, highlight: false, key: 0 }];
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.split(regex).map((part, i) => ({
    text: part,
    highlight: regex.test(part),
    key: i,
  }));
}

export default function SearchScreen() {
  const { colors } = useTheme();
  const { version, fontSize } = useSettings();
  const { addFavorite, isFavorite } = useFavorites();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = useCallback(async () => {
    const trimmed = query.trim();
    if (!trimmed || trimmed.length < 3) return;
    setLoading(true);
    setSearched(true);
    try {
      const data = await searchVerses(version, trimmed);
      setResults(data.verses || []);
    } catch (e) {
      console.warn('Search error:', e);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [query, version]);

  const handleShare = (item) => {
    Share.share({
      message: `"${item.text}"\n\n${item.book.name} ${item.chapter}:${item.number}\n\n- Bíblia Palavra Viva`,
    });
  };

  const handleFavorite = (item) => {
    if (!isFavorite(item.book.abbrev.pt, item.chapter, item.number)) {
      addFavorite(item);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Search Input */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: colors.card }]}>
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.input, { color: colors.text }]}
            placeholder="Buscar palavra ou frase..."
            placeholderTextColor={colors.textSecondary}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => { setQuery(''); setResults([]); setSearched(false); }}>
              <Ionicons name="close-circle" size={22} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleSearch}
          disabled={query.trim().length < 3}
        >
          <LinearGradient
            colors={query.trim().length < 3 ? [colors.border, colors.border] : ['#1B3A4B', '#2C5F7A']}
            style={styles.searchBtn}
          >
            <Text style={styles.searchBtnText}>Buscar</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {loading ? (
        <LoadingSpinner />
      ) : searched && results.length === 0 ? (
        <View style={styles.empty}>
          <View style={[styles.emptyIcon, { backgroundColor: colors.card }]}>
            <Ionicons name="search-outline" size={40} color={colors.textSecondary} />
          </View>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>Nenhum resultado</Text>
          <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
            Tente outra palavra ou frase
          </Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item, i) => `${item.book.abbrev.pt}-${item.chapter}-${item.number}-${i}`}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListHeaderComponent={
            results.length > 0 ? (
              <View style={styles.resultHeader}>
                <View style={[styles.resultBadge, { backgroundColor: colors.secondary }]}>
                  <Text style={styles.resultBadgeText}>{results.length}</Text>
                </View>
                <Text style={[styles.resultCount, { color: colors.textSecondary }]}>
                  resultado{results.length !== 1 ? 's' : ''} encontrado{results.length !== 1 ? 's' : ''}
                </Text>
              </View>
            ) : null
          }
          renderItem={({ item }) => {
            const parts = highlightText(item.text, query.trim());
            const fav = isFavorite(item.book.abbrev.pt, item.chapter, item.number);
            return (
              <View style={[styles.resultCard, { backgroundColor: colors.card }]}>
                <View style={styles.resultTop}>
                  <View style={[styles.refBadge, { backgroundColor: colors.secondary + '15' }]}>
                    <Text style={[styles.refText, { color: colors.secondary }]}>
                      {item.book.name} {item.chapter}:{item.number}
                    </Text>
                  </View>
                  <View style={styles.resultActions}>
                    <TouchableOpacity onPress={() => handleFavorite(item)} style={styles.resultActionBtn}>
                      <Ionicons name={fav ? 'heart' : 'heart-outline'} size={18}
                        color={fav ? colors.error : colors.textSecondary} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleShare(item)} style={styles.resultActionBtn}>
                      <Ionicons name="share-social-outline" size={18} color={colors.textSecondary} />
                    </TouchableOpacity>
                  </View>
                </View>
                <Text style={[styles.verseText, { color: colors.text, fontSize: fontSize.verse - 2 }]}>
                  {parts.map((p) => (
                    <Text
                      key={p.key}
                      style={p.highlight ? {
                        backgroundColor: colors.secondary + '35',
                        fontWeight: '700',
                        borderRadius: 3,
                      } : null}
                    >
                      {p.text}
                    </Text>
                  ))}
                </Text>
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchContainer: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16,
    paddingVertical: 12, borderRadius: 14, gap: 10,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 3,
  },
  input: { flex: 1, fontSize: 16 },
  searchBtn: {
    marginTop: 10, paddingVertical: 14, borderRadius: 14, alignItems: 'center',
  },
  searchBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  resultHeader: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8,
  },
  resultBadge: {
    paddingHorizontal: 10, paddingVertical: 3, borderRadius: 8,
  },
  resultBadgeText: { color: '#FFF', fontSize: 13, fontWeight: '800' },
  resultCount: { fontSize: 14 },
  resultCard: {
    marginHorizontal: 16, marginVertical: 5, padding: 16, borderRadius: 14,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 3,
  },
  resultTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  refBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  refText: { fontSize: 13, fontWeight: '700' },
  resultActions: { flexDirection: 'row', gap: 8 },
  resultActionBtn: { padding: 4 },
  verseText: { lineHeight: 26 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  emptyIcon: {
    width: 80, height: 80, borderRadius: 24, justifyContent: 'center', alignItems: 'center',
  },
  emptyTitle: { fontSize: 18, fontWeight: '700' },
  emptySubtitle: { fontSize: 14 },
});
