import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

export default function ChapterSelectScreen({ route, navigation }) {
  const { colors } = useTheme();
  const { abbrev, bookName, totalChapters } = route.params;

  const chapters = Array.from({ length: totalChapters }, (_, i) => i + 1);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Book Header */}
      <LinearGradient
        colors={[colors.gradient1, colors.gradient2]}
        style={styles.header}
      >
        <Text style={styles.bookName}>{bookName}</Text>
        <Text style={styles.bookInfo}>{totalChapters} capítulos</Text>
        <View style={styles.headerDecor}>
          <View style={styles.headerLine} />
          <Ionicons name="book" size={12} color="rgba(212,168,67,0.5)" />
          <View style={styles.headerLine} />
        </View>
      </LinearGradient>

      <Text style={[styles.selectLabel, { color: colors.textSecondary }]}>
        Selecione um capítulo
      </Text>

      <FlatList
        data={chapters}
        numColumns={5}
        keyExtractor={(item) => String(item)}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.6}
            style={[styles.chapterBtn, { backgroundColor: colors.card }]}
            onPress={() =>
              navigation.navigate('Reading', { abbrev, bookName, chapter: item, totalChapters })
            }
          >
            <Text style={[styles.chapterText, { color: colors.text }]}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingVertical: 24, alignItems: 'center',
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
  },
  bookName: { color: '#FFF', fontSize: 24, fontWeight: '800' },
  bookInfo: { color: 'rgba(255,255,255,0.6)', fontSize: 14, marginTop: 4 },
  headerDecor: {
    flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10, opacity: 0.5,
  },
  headerLine: { width: 30, height: 1, backgroundColor: '#D4A843' },
  selectLabel: {
    fontSize: 14, fontWeight: '600', paddingHorizontal: 20,
    paddingTop: 20, paddingBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5,
  },
  grid: { paddingHorizontal: 14, paddingBottom: 20 },
  chapterBtn: {
    flex: 1, aspectRatio: 1, margin: 5, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center', maxWidth: '18%',
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 2,
  },
  chapterText: { fontSize: 17, fontWeight: '700' },
});
