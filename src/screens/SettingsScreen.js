import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Switch, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useSettings } from '../contexts/SettingsContext';
import { getVersions } from '../api/bible';
import { FONT_SIZES } from '../utils/constants';

export default function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { version, changeVersion, fontSizeKey, changeFontSize } = useSettings();
  const [versions, setVersions] = useState([]);
  const [showVersions, setShowVersions] = useState(false);
  const [showFontSizes, setShowFontSizes] = useState(false);

  useEffect(() => {
    getVersions().then(setVersions).catch(() => {});
  }, []);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* App Header */}
      <LinearGradient colors={[colors.gradient1, colors.gradient2]} style={styles.hero}>
        <View style={styles.heroIcon}>
          <Ionicons name="book" size={32} color="#D4A843" />
        </View>
        <Text style={styles.heroTitle}>Bíblia Palavra Viva</Text>
        <Text style={styles.heroVersion}>Versão 1.0.0</Text>
      </LinearGradient>

      {/* Reading Section */}
      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Leitura</Text>

      <View style={[styles.card, { backgroundColor: colors.card }]}>
        {/* Bible Version */}
        <TouchableOpacity
          style={[styles.row, { borderBottomColor: colors.border }]}
          onPress={() => setShowVersions(!showVersions)}
        >
          <View style={[styles.rowIcon, { backgroundColor: colors.secondary + '15' }]}>
            <Ionicons name="book-outline" size={18} color={colors.secondary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowLabel, { color: colors.text }]}>Versão da Bíblia</Text>
          </View>
          <Text style={[styles.rowValue, { color: colors.secondary }]}>{version.toUpperCase()}</Text>
          <Ionicons name={showVersions ? 'chevron-up' : 'chevron-down'} size={18} color={colors.textSecondary} />
        </TouchableOpacity>

        {showVersions && (
          <View style={[styles.optionsList, { borderBottomColor: colors.border }]}>
            {versions.map((v) => (
              <TouchableOpacity
                key={v.version}
                style={[
                  styles.option,
                  version === v.version && { backgroundColor: colors.secondary + '15' },
                ]}
                onPress={() => { changeVersion(v.version); setShowVersions(false); }}
              >
                <Text style={[styles.optionText, { color: colors.text }]}>
                  {v.version.toUpperCase()}
                </Text>
                <Text style={[styles.optionDesc, { color: colors.textSecondary }]} numberOfLines={1}>
                  {v.verses}
                </Text>
                {version === v.version && (
                  <Ionicons name="checkmark-circle" size={20} color={colors.secondary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Font Size */}
        <TouchableOpacity
          style={[styles.row, { borderBottomWidth: 0 }]}
          onPress={() => setShowFontSizes(!showFontSizes)}
        >
          <View style={[styles.rowIcon, { backgroundColor: colors.secondary + '15' }]}>
            <Ionicons name="text-outline" size={18} color={colors.secondary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowLabel, { color: colors.text }]}>Tamanho da fonte</Text>
          </View>
          <Text style={[styles.rowValue, { color: colors.secondary }]}>{FONT_SIZES[fontSizeKey].label}</Text>
          <Ionicons name={showFontSizes ? 'chevron-up' : 'chevron-down'} size={18} color={colors.textSecondary} />
        </TouchableOpacity>

        {showFontSizes && (
          <View style={styles.fontOptions}>
            {Object.entries(FONT_SIZES).map(([key, val]) => (
              <TouchableOpacity
                key={key}
                style={[
                  styles.fontBtn,
                  {
                    backgroundColor: fontSizeKey === key ? colors.secondary : colors.background,
                    borderColor: fontSizeKey === key ? colors.secondary : colors.border,
                  },
                ]}
                onPress={() => { changeFontSize(key); setShowFontSizes(false); }}
              >
                <Text style={[
                  styles.fontBtnText,
                  { color: fontSizeKey === key ? '#FFF' : colors.text, fontSize: val.verse - 4 },
                ]}>
                  Aa
                </Text>
                <Text style={[
                  styles.fontBtnLabel,
                  { color: fontSizeKey === key ? '#FFF' : colors.textSecondary },
                ]}>
                  {val.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Appearance */}
      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Aparência</Text>

      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <View style={styles.row}>
          <View style={[styles.rowIcon, { backgroundColor: isDark ? '#2C3E80' : '#FFF3D6' }]}>
            <Ionicons name={isDark ? 'moon' : 'sunny'} size={18} color={isDark ? '#A8C0FF' : '#D4A843'} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowLabel, { color: colors.text }]}>Tema escuro</Text>
            <Text style={[styles.rowDesc, { color: colors.textSecondary }]}>
              {isDark ? 'Ativado' : 'Desativado'}
            </Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.border, true: colors.secondary + '60' }}
            thumbColor={isDark ? colors.secondary : '#f4f3f4'}
          />
        </View>
      </View>

      {/* About */}
      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Sobre</Text>

      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <View style={styles.row}>
          <View style={[styles.rowIcon, { backgroundColor: colors.secondary + '15' }]}>
            <Ionicons name="information-circle-outline" size={18} color={colors.secondary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowLabel, { color: colors.text }]}>Bíblia Palavra Viva</Text>
            <Text style={[styles.rowDesc, { color: colors.textSecondary }]}>
              Dados: A Bíblia Digital (abibliadigital.com.br)
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: {
    alignItems: 'center', paddingVertical: 30,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
  },
  heroIcon: {
    width: 60, height: 60, borderRadius: 20, backgroundColor: 'rgba(212,168,67,0.15)',
    justifyContent: 'center', alignItems: 'center', marginBottom: 10,
  },
  heroTitle: { color: '#FFF', fontSize: 20, fontWeight: '800' },
  heroVersion: { color: 'rgba(255,255,255,0.5)', fontSize: 13, marginTop: 4 },
  sectionTitle: {
    fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1,
    paddingHorizontal: 20, paddingTop: 24, paddingBottom: 10,
  },
  card: {
    marginHorizontal: 16, borderRadius: 16, overflow: 'hidden',
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 3,
  },
  row: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16,
    paddingVertical: 14, gap: 12, borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'transparent',
  },
  rowIcon: {
    width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center',
  },
  rowLabel: { fontSize: 16, fontWeight: '600' },
  rowDesc: { fontSize: 12, marginTop: 2 },
  rowValue: { fontSize: 14, fontWeight: '700', marginRight: 6 },
  optionsList: {
    paddingHorizontal: 12, paddingBottom: 12, borderBottomWidth: StyleSheet.hairlineWidth,
  },
  option: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: 14, paddingVertical: 12, borderRadius: 10,
  },
  optionText: { fontSize: 15, fontWeight: '700', minWidth: 40 },
  optionDesc: { flex: 1, fontSize: 13 },
  fontOptions: {
    flexDirection: 'row', paddingHorizontal: 12, paddingBottom: 12, gap: 8,
  },
  fontBtn: {
    flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: 12, borderWidth: 1.5,
  },
  fontBtnText: { fontWeight: '700' },
  fontBtnLabel: { fontSize: 10, marginTop: 4, fontWeight: '600' },
});
