import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Modal, FlatList, Share, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useSettings } from '../contexts/SettingsContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { getChapter } from '../api/bible';
import { saveLastRead } from '../utils/storage';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ReadingScreen({ route, navigation }) {
  const { colors } = useTheme();
  const { version, fontSize } = useSettings();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const { abbrev, bookName, chapter: initialChapter, totalChapters } = route.params;

  const [chapter, setChapter] = useState(initialChapter);
  const [verses, setVerses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVerses, setSelectedVerses] = useState(new Set());
  const [showSelector, setShowSelector] = useState(false);
  const [selectorMode, setSelectorMode] = useState(null);
  const [rangeStart, setRangeStart] = useState(null);
  const [rangeEnd, setRangeEnd] = useState(null);
  const [rangeActive, setRangeActive] = useState(false); // FILTRO ATIVO
  const scrollRef = useRef();

  useEffect(() => {
    setLoading(true);
    setSelectedVerses(new Set());
    setRangeStart(null);
    setRangeEnd(null);
    setRangeActive(false);
    getChapter(version, abbrev, chapter)
      .then((data) => {
        setVerses(data.verses || []);
        saveLastRead({ abbrev, bookName, chapter, totalChapters });
      })
      .catch((e) => console.warn('Error:', e))
      .finally(() => setLoading(false));
  }, [version, abbrev, chapter]);

  useEffect(() => {
    navigation.setOptions({
      headerTitle: () => (
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerTitle}>
          <Text style={[styles.headerBook, { color: colors.text }]}>{bookName}</Text>
          <Text style={[styles.headerChapter, { color: colors.secondary }]}>Capítulo {chapter}</Text>
        </TouchableOpacity>
      ),
    });
  }, [chapter, bookName, colors]);

  // Versículos visíveis - filtra quando range está ativo
  const displayVerses = useMemo(() => {
    if (rangeActive && rangeStart && rangeEnd) {
      return verses.filter((v) => v.number >= rangeStart && v.number <= rangeEnd);
    }
    return verses;
  }, [verses, rangeActive, rangeStart, rangeEnd]);

  const goToChapter = (num) => {
    setChapter(num);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  const toggleVerse = (num) => {
    const next = new Set(selectedVerses);
    if (next.has(num)) next.delete(num);
    else next.add(num);
    setSelectedVerses(next);
  };

  const handleFavoriteSelected = () => {
    const sorted = [...selectedVerses].sort((a, b) => a - b);
    sorted.forEach((num) => {
      const v = verses.find((vv) => vv.number === num);
      if (v && !isFavorite(abbrev, chapter, v.number)) {
        addFavorite({ ...v, book: { name: bookName, abbrev: { pt: abbrev } }, chapter });
      }
    });
    setSelectedVerses(new Set());
  };

  const handleShareSelected = () => {
    const sorted = [...selectedVerses].sort((a, b) => a - b);
    const text = sorted.map((num) => {
      const v = verses.find((vv) => vv.number === num);
      return `${num}. ${v?.text}`;
    }).join('\n');
    const range = sorted.length === 1 ? sorted[0] : `${sorted[0]}-${sorted[sorted.length - 1]}`;
    Share.share({
      message: `${text}\n\n${bookName} ${chapter}:${range}\n\n- Bíblia Palavra Viva`,
    });
    setSelectedVerses(new Set());
  };

  const openRangeSelector = (mode) => {
    setSelectorMode(mode);
    setShowSelector(true);
  };

  const selectRange = (num) => {
    if (selectorMode === 'start') {
      setRangeStart(num);
      if (rangeEnd && num > rangeEnd) setRangeEnd(null);
    } else {
      setRangeEnd(num);
    }
    setShowSelector(false);
  };

  // Aplica o filtro - mostra SÓ os versículos selecionados
  const applyRange = () => {
    if (rangeStart && rangeEnd) {
      setRangeActive(true);
      const set = new Set();
      for (let i = rangeStart; i <= rangeEnd; i++) set.add(i);
      setSelectedVerses(set);
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    }
  };

  // Limpa filtro - volta a mostrar todos
  const clearRange = () => {
    setRangeStart(null);
    setRangeEnd(null);
    setRangeActive(false);
    setSelectedVerses(new Set());
  };

  if (loading) return <LoadingSpinner />;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Verse Range Selector Bar */}
      <View style={[styles.rangeBar, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity
          style={[styles.rangeBtn, {
            backgroundColor: rangeStart ? colors.secondary + '12' : colors.background,
            borderColor: rangeStart ? colors.secondary : colors.border,
          }]}
          onPress={() => openRangeSelector('start')}
        >
          <Text style={[styles.rangeBtnLabel, { color: colors.textSecondary }]}>De</Text>
          <Text style={[styles.rangeBtnValue, { color: rangeStart ? colors.secondary : colors.textSecondary }]}>
            {rangeStart || '—'}
          </Text>
        </TouchableOpacity>

        <Ionicons name="arrow-forward" size={16} color={colors.textSecondary} />

        <TouchableOpacity
          style={[styles.rangeBtn, {
            backgroundColor: rangeEnd ? colors.secondary + '12' : colors.background,
            borderColor: rangeEnd ? colors.secondary : colors.border,
          }]}
          onPress={() => openRangeSelector('end')}
        >
          <Text style={[styles.rangeBtnLabel, { color: colors.textSecondary }]}>Até</Text>
          <Text style={[styles.rangeBtnValue, { color: rangeEnd ? colors.secondary : colors.textSecondary }]}>
            {rangeEnd || '—'}
          </Text>
        </TouchableOpacity>

        {rangeStart && rangeEnd && !rangeActive ? (
          <TouchableOpacity
            style={[styles.rangeApply, { backgroundColor: colors.secondary }]}
            onPress={applyRange}
          >
            <Ionicons name="eye-outline" size={18} color="#FFF" />
          </TouchableOpacity>
        ) : null}

        {(rangeStart || rangeEnd || rangeActive) ? (
          <TouchableOpacity onPress={clearRange} style={styles.rangeClear}>
            <Ionicons name="close-circle" size={24} color={rangeActive ? colors.error : colors.textSecondary} />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Active Range Banner */}
      {rangeActive && (
        <View style={[styles.rangeBanner, { backgroundColor: colors.secondary + '15' }]}>
          <Ionicons name="filter" size={14} color={colors.secondary} />
          <Text style={[styles.rangeBannerText, { color: colors.secondary }]}>
            Exibindo versículos {rangeStart} a {rangeEnd} de {verses.length}
          </Text>
          <TouchableOpacity onPress={clearRange}>
            <Text style={[styles.rangeBannerLink, { color: colors.primary }]}>Ver todos</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Verses */}
      <ScrollView ref={scrollRef} contentContainerStyle={styles.content}>
        {displayVerses.map((v) => {
          const isSelected = selectedVerses.has(v.number);
          const fav = isFavorite(abbrev, chapter, v.number);
          return (
            <TouchableOpacity
              key={v.number}
              onPress={() => toggleVerse(v.number)}
              activeOpacity={0.7}
            >
              <View style={[
                styles.verseRow,
                isSelected && { backgroundColor: colors.verseHighlight, borderRadius: 10 },
              ]}>
                <View style={[
                  styles.verseNumBg,
                  isSelected
                    ? { backgroundColor: colors.secondary }
                    : { backgroundColor: 'transparent' },
                ]}>
                  <Text style={[
                    styles.verseNum,
                    { color: isSelected ? '#FFF' : colors.secondary },
                  ]}>
                    {v.number}
                  </Text>
                </View>
                <Text style={[styles.verseText, { color: colors.text, fontSize: fontSize.verse }]}>
                  {v.text}
                </Text>
                {fav && (
                  <Ionicons name="heart" size={12} color={colors.error} style={{ marginLeft: 4, marginTop: 4 }} />
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Selected Actions */}
      {selectedVerses.size > 0 && (
        <View style={[styles.selectionBar, { backgroundColor: colors.card }]}>
          <View style={[styles.selectionBadge, { backgroundColor: colors.secondary }]}>
            <Text style={styles.selectionCount}>{selectedVerses.size}</Text>
          </View>
          <Text style={[styles.selectionLabel, { color: colors.text }]}>
            versículo{selectedVerses.size > 1 ? 's' : ''}
          </Text>
          <View style={{ flex: 1 }} />
          <TouchableOpacity style={[styles.selectionBtn, { backgroundColor: colors.background }]} onPress={handleFavoriteSelected}>
            <Ionicons name="heart-outline" size={20} color={colors.error} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.selectionBtn, { backgroundColor: colors.background }]} onPress={handleShareSelected}>
            <Ionicons name="share-social-outline" size={20} color={colors.secondary} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.selectionBtn, { backgroundColor: colors.background }]} onPress={() => setSelectedVerses(new Set())}>
            <Ionicons name="close" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      )}

      {/* Chapter Navigation */}
      <View style={[styles.navBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <TouchableOpacity
          style={[styles.navBtn, chapter <= 1 && { opacity: 0.3 }]}
          disabled={chapter <= 1}
          onPress={() => goToChapter(chapter - 1)}
        >
          <LinearGradient
            colors={chapter <= 1 ? [colors.border, colors.border] : ['#1B3A4B', '#2C5F7A']}
            style={styles.navBtnGradient}
          >
            <Ionicons name="chevron-back" size={18} color="#FFF" />
          </LinearGradient>
          <Text style={[styles.navBtnText, { color: colors.textSecondary }]}>Anterior</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.navCenter}>
          <Text style={[styles.navChapter, { color: colors.text }]}>{chapter}</Text>
          <Text style={[styles.navTotal, { color: colors.textSecondary }]}>de {totalChapters}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navBtn, chapter >= totalChapters && { opacity: 0.3 }]}
          disabled={chapter >= totalChapters}
          onPress={() => goToChapter(chapter + 1)}
        >
          <Text style={[styles.navBtnText, { color: colors.textSecondary }]}>Próximo</Text>
          <LinearGradient
            colors={chapter >= totalChapters ? [colors.border, colors.border] : ['#1B3A4B', '#2C5F7A']}
            style={styles.navBtnGradient}
          >
            <Ionicons name="chevron-forward" size={18} color="#FFF" />
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Verse Picker Modal */}
      <Modal visible={showSelector} transparent animationType="slide">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowSelector(false)}
        >
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHandle} />
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              {selectorMode === 'start' ? 'Versículo inicial' : 'Versículo final'}
            </Text>
            <FlatList
              data={verses.filter((v) =>
                selectorMode === 'end' && rangeStart ? v.number >= rangeStart : true
              )}
              numColumns={6}
              keyExtractor={(item) => String(item.number)}
              contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 30 }}
              renderItem={({ item }) => {
                const isCurrent =
                  (selectorMode === 'start' && item.number === rangeStart) ||
                  (selectorMode === 'end' && item.number === rangeEnd);
                return (
                  <TouchableOpacity
                    style={[
                      styles.pickerBtn,
                      { backgroundColor: isCurrent ? colors.secondary : colors.background },
                    ]}
                    onPress={() => selectRange(item.number)}
                  >
                    <Text style={[
                      styles.pickerText,
                      { color: isCurrent ? '#FFF' : colors.text },
                    ]}>
                      {item.number}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerTitle: { alignItems: 'center' },
  headerBook: { fontSize: 16, fontWeight: '700' },
  headerChapter: { fontSize: 12, fontWeight: '600' },

  rangeBar: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16,
    paddingVertical: 10, gap: 8, borderBottomWidth: 1,
  },
  rangeBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1.5,
  },
  rangeBtnLabel: { fontSize: 12, fontWeight: '500' },
  rangeBtnValue: { fontSize: 16, fontWeight: '800', minWidth: 20, textAlign: 'center' },
  rangeApply: {
    width: 36, height: 36, borderRadius: 12, justifyContent: 'center', alignItems: 'center',
  },
  rangeClear: { padding: 2 },

  rangeBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    paddingHorizontal: 16, paddingVertical: 10,
  },
  rangeBannerText: { fontSize: 13, fontWeight: '600', flex: 1 },
  rangeBannerLink: { fontSize: 13, fontWeight: '700', textDecorationLine: 'underline' },

  content: { padding: 16, paddingBottom: 100 },
  verseRow: {
    flexDirection: 'row', paddingVertical: 6, paddingHorizontal: 6, marginVertical: 1,
  },
  verseNumBg: {
    width: 26, height: 26, borderRadius: 8, justifyContent: 'center',
    alignItems: 'center', marginRight: 10, marginTop: 2,
  },
  verseNum: { fontSize: 11, fontWeight: '800' },
  verseText: { flex: 1, lineHeight: 30 },

  selectionBar: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16,
    paddingVertical: 12, gap: 8,
    elevation: 8, shadowColor: '#000', shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1, shadowRadius: 6,
  },
  selectionBadge: {
    width: 28, height: 28, borderRadius: 9, justifyContent: 'center', alignItems: 'center',
  },
  selectionCount: { color: '#FFF', fontSize: 13, fontWeight: '800' },
  selectionLabel: { fontSize: 14, fontWeight: '500' },
  selectionBtn: {
    width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center',
  },

  navBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12, borderTopWidth: 1,
  },
  navBtn: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  navBtnGradient: {
    width: 36, height: 36, borderRadius: 12, justifyContent: 'center', alignItems: 'center',
  },
  navBtnText: { fontSize: 13, fontWeight: '600' },
  navCenter: { alignItems: 'center' },
  navChapter: { fontSize: 22, fontWeight: '800' },
  navTotal: { fontSize: 11 },

  modalOverlay: {
    flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalContent: {
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    paddingTop: 12, maxHeight: '50%',
  },
  modalHandle: {
    width: 40, height: 4, borderRadius: 2, backgroundColor: '#ccc',
    alignSelf: 'center', marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18, fontWeight: '700', textAlign: 'center', marginBottom: 16,
  },
  pickerBtn: {
    flex: 1, aspectRatio: 1, margin: 5, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center', maxWidth: '14.6%',
  },
  pickerText: { fontSize: 16, fontWeight: '700' },
});
