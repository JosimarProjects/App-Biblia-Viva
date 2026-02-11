import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Share } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { useSettings } from '../contexts/SettingsContext';

export default function VerseCard({ verse, showActions = true, style }) {
  const { colors } = useTheme();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const { fontSize } = useSettings();

  const abbrev = verse.book?.abbrev?.pt || verse.abbrev;
  const bookName = verse.book?.name || verse.bookName;
  const favorited = isFavorite(abbrev, verse.chapter, verse.number);

  const reference = `${bookName} ${verse.chapter}:${verse.number}`;

  const handleShare = () => {
    Share.share({
      message: `"${verse.text}"\n\n${reference} - Bíblia Palavra Viva`,
    });
  };

  const handleFavorite = () => {
    if (favorited) {
      removeFavorite(`${abbrev}-${verse.chapter}-${verse.number}`);
    } else {
      addFavorite(verse);
    }
  };

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }, style]}>
      <Text style={[styles.text, { color: colors.text, fontSize: fontSize.verse }]}>
        "{verse.text}"
      </Text>
      <Text style={[styles.reference, { color: colors.secondary }]}>
        {reference}
      </Text>
      {showActions && (
        <View style={styles.actions}>
          <TouchableOpacity onPress={handleFavorite} style={styles.actionBtn}>
            <Ionicons
              name={favorited ? 'heart' : 'heart-outline'}
              size={22}
              color={favorited ? '#E74C3C' : colors.textSecondary}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleShare} style={styles.actionBtn}>
            <Ionicons name="share-social-outline" size={22} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  text: {
    lineHeight: 28,
    fontStyle: 'italic',
  },
  reference: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 16,
  },
  actionBtn: {
    padding: 4,
  },
});
