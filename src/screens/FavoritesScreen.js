import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Share, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { useSettings } from '../contexts/SettingsContext';

export default function FavoritesScreen() {
  const { colors } = useTheme();
  const { favorites, removeFavorite } = useFavorites();
  const { fontSize } = useSettings();

  const handleShare = (item) => {
    Share.share({
      message: `"${item.text}"\n\n${item.bookName} ${item.chapter}:${item.number}\n\n- Bíblia Palavra Viva`,
    });
  };

  const handleRemove = (item) => {
    Alert.alert(
      'Remover favorito',
      `Remover ${item.bookName} ${item.chapter}:${item.number} dos favoritos?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Remover', style: 'destructive', onPress: () => removeFavorite(item.id) },
      ]
    );
  };

  if (favorites.length === 0) {
    return (
      <View style={[styles.empty, { backgroundColor: colors.background }]}>
        <View style={[styles.emptyIcon, { backgroundColor: colors.card }]}>
          <Ionicons name="heart-outline" size={48} color={colors.secondary} />
        </View>
        <Text style={[styles.emptyTitle, { color: colors.text }]}>Nenhum favorito</Text>
        <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
          Toque em um versículo durante a leitura{'\n'}para salvá-lo aqui
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View style={[styles.countBadge, { backgroundColor: colors.secondary }]}>
          <Text style={styles.countText}>{favorites.length}</Text>
        </View>
        <Text style={[styles.headerText, { color: colors.textSecondary }]}>
          versículo{favorites.length !== 1 ? 's' : ''} salvo{favorites.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <View style={[styles.cardAccent, { backgroundColor: colors.secondary }]} />
            <View style={styles.cardContent}>
              <View style={[styles.refBadge, { backgroundColor: colors.secondary + '15' }]}>
                <Text style={[styles.refText, { color: colors.secondary }]}>
                  {item.bookName} {item.chapter}:{item.number}
                </Text>
              </View>
              <Text style={[styles.verseText, { color: colors.text, fontSize: fontSize.verse - 1 }]}>
                "{item.text}"
              </Text>
              <View style={styles.actions}>
                <TouchableOpacity
                  style={[styles.actionBtn, { backgroundColor: colors.background }]}
                  onPress={() => handleShare(item)}
                >
                  <Ionicons name="share-social-outline" size={18} color={colors.secondary} />
                  <Text style={[styles.actionLabel, { color: colors.secondary }]}>Compartilhar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actionBtn, { backgroundColor: colors.error + '10' }]}
                  onPress={() => handleRemove(item)}
                >
                  <Ionicons name="trash-outline" size={18} color={colors.error} />
                  <Text style={[styles.actionLabel, { color: colors.error }]}>Remover</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: 20, paddingVertical: 14,
  },
  countBadge: {
    paddingHorizontal: 10, paddingVertical: 3, borderRadius: 8,
  },
  countText: { color: '#FFF', fontSize: 13, fontWeight: '800' },
  headerText: { fontSize: 14 },
  card: {
    marginHorizontal: 16, marginVertical: 5, borderRadius: 16, overflow: 'hidden',
    flexDirection: 'row',
    elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08, shadowRadius: 4,
  },
  cardAccent: { width: 4 },
  cardContent: { flex: 1, padding: 16 },
  refBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 10 },
  refText: { fontSize: 13, fontWeight: '700' },
  verseText: { lineHeight: 26, fontStyle: 'italic' },
  actions: { flexDirection: 'row', marginTop: 14, gap: 10 },
  actionBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10,
  },
  actionLabel: { fontSize: 13, fontWeight: '600' },
  empty: {
    flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40, gap: 14,
  },
  emptyIcon: {
    width: 90, height: 90, borderRadius: 28, justifyContent: 'center', alignItems: 'center',
    elevation: 2,
  },
  emptyTitle: { fontSize: 20, fontWeight: '700' },
  emptySubtitle: { fontSize: 14, textAlign: 'center', lineHeight: 22 },
});
