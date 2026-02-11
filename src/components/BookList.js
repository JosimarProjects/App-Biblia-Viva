import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SectionList, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { BOOK_GROUPS } from '../utils/constants';

export default function BookList({ books, onSelectBook }) {
  const { colors } = useTheme();
  const [activeTestament, setActiveTestament] = useState('old');

  const groups = activeTestament === 'old'
    ? BOOK_GROUPS.oldTestament
    : BOOK_GROUPS.newTestament;

  const sections = groups.map((group) => ({
    title: group.name,
    icon: group.icon,
    data: group.abbrevs
      .map((abbrev) => books.find((b) => b.abbrev.pt === abbrev))
      .filter(Boolean),
  }));

  return (
    <View style={{ flex: 1 }}>
      {/* Testament Toggle */}
      <View style={[styles.toggleContainer, { backgroundColor: colors.background }]}>
        <View style={[styles.toggleBg, { backgroundColor: colors.card }]}>
          <TouchableOpacity
            style={styles.toggleBtn}
            onPress={() => setActiveTestament('old')}
          >
            {activeTestament === 'old' ? (
              <LinearGradient colors={['#1B3A4B', '#2C5F7A']} style={styles.toggleActive}>
                <Text style={styles.toggleActiveText}>Antigo Testamento</Text>
              </LinearGradient>
            ) : (
              <Text style={[styles.toggleText, { color: colors.textSecondary }]}>Antigo Testamento</Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.toggleBtn}
            onPress={() => setActiveTestament('new')}
          >
            {activeTestament === 'new' ? (
              <LinearGradient colors={['#1B3A4B', '#2C5F7A']} style={styles.toggleActive}>
                <Text style={styles.toggleActiveText}>Novo Testamento</Text>
              </LinearGradient>
            ) : (
              <Text style={[styles.toggleText, { color: colors.textSecondary }]}>Novo Testamento</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.abbrev.pt}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderSectionHeader={({ section }) => (
          <View style={[styles.sectionHeader, { backgroundColor: colors.background }]}>
            <View style={[styles.sectionIconBg, { backgroundColor: colors.secondary + '15' }]}>
              <Ionicons name={section.icon} size={16} color={colors.secondary} />
            </View>
            <Text style={[styles.sectionTitle, { color: colors.secondary }]}>
              {section.title}
            </Text>
            <View style={[styles.sectionLine, { backgroundColor: colors.border }]} />
          </View>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.6}
            style={[styles.bookItem, { backgroundColor: colors.card }]}
            onPress={() => onSelectBook(item)}
          >
            <View style={[styles.bookAbbrev, { backgroundColor: colors.secondary + '12' }]}>
              <Text style={[styles.bookAbbrevText, { color: colors.secondary }]}>
                {item.abbrev.pt.toUpperCase()}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.bookName, { color: colors.text }]}>{item.name}</Text>
              <Text style={[styles.bookChapters, { color: colors.textSecondary }]}>
                {item.chapters} capítulo{item.chapters > 1 ? 's' : ''}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.border} />
          </TouchableOpacity>
        )}
        stickySectionHeadersEnabled
        ItemSeparatorComponent={() => (
          <View style={{ height: 1, marginLeft: 76, backgroundColor: colors.border + '50' }} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  toggleContainer: { paddingHorizontal: 16, paddingVertical: 12 },
  toggleBg: {
    flexDirection: 'row', borderRadius: 14, padding: 4,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 3,
  },
  toggleBtn: { flex: 1, alignItems: 'center' },
  toggleActive: {
    paddingVertical: 10, borderRadius: 11, width: '100%', alignItems: 'center',
  },
  toggleActiveText: { color: '#FFF', fontSize: 13, fontWeight: '700' },
  toggleText: { paddingVertical: 10, fontSize: 13, fontWeight: '600' },
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16,
    paddingTop: 18, paddingBottom: 8, gap: 10,
  },
  sectionIconBg: {
    width: 28, height: 28, borderRadius: 8, justifyContent: 'center', alignItems: 'center',
  },
  sectionTitle: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.8 },
  sectionLine: { flex: 1, height: 1 },
  bookItem: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 13,
  },
  bookAbbrev: {
    width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 14,
  },
  bookAbbrevText: { fontSize: 12, fontWeight: '800', letterSpacing: 0.5 },
  bookName: { fontSize: 16, fontWeight: '600' },
  bookChapters: { fontSize: 12, marginTop: 2 },
});
