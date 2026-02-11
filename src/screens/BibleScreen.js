import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { getBooks } from '../api/bible';
import BookList from '../components/BookList';
import LoadingSpinner from '../components/LoadingSpinner';

export default function BibleScreen({ navigation }) {
  const { colors } = useTheme();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBooks()
      .then(setBooks)
      .catch((e) => console.warn('Error loading books:', e))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <BookList
        books={books}
        onSelectBook={(book) =>
          navigation.navigate('ChapterSelect', {
            abbrev: book.abbrev.pt,
            bookName: book.name,
            totalChapters: book.chapters,
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
