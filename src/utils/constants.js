export const COLORS = {
  light: {
    primary: '#1B3A4B',
    primaryLight: '#2C5F7A',
    secondary: '#D4A843',
    secondaryLight: '#F0D78C',
    background: '#FAF6F0',
    surface: '#FFFFFF',
    card: '#FFFFFF',
    cardElevated: '#FFFCF5',
    text: '#1A1A2E',
    textSecondary: '#7A7A8E',
    border: '#E8E4DD',
    accent: '#D4A843',
    gradient1: '#1B3A4B',
    gradient2: '#2C5F7A',
    error: '#E74C3C',
    success: '#27AE60',
    verseHighlight: 'rgba(212,168,67,0.12)',
  },
  dark: {
    primary: '#2C5F7A',
    primaryLight: '#3A7A9B',
    secondary: '#D4A843',
    secondaryLight: '#F0D78C',
    background: '#0F1523',
    surface: '#1A2035',
    card: '#1E2640',
    cardElevated: '#242E4A',
    text: '#F0EDE8',
    textSecondary: '#8A8E9E',
    border: '#2A3350',
    accent: '#D4A843',
    gradient1: '#0F1523',
    gradient2: '#1A2035',
    error: '#E74C3C',
    success: '#2ECC71',
    verseHighlight: 'rgba(212,168,67,0.15)',
  },
};

export const API_BASE_URL = 'https://www.abibliadigital.com.br/api';
export const API_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdHIiOiJUaHUgTWF5IDMwIDIwMjQgMTM6NTc6MzcgR01UKzAwMDAuNjY1ODgzODBmZjA0MWUwMDI4OGEyMTIzIiwiaWF0IjoxNzE3MDc3NDU3fQ.dlAtkD62fcaN6-mgtIGF9_DqoLXliYgLlsd-tIbuTYc';

export const DEFAULT_VERSION = 'nvi';

export const BOOK_GROUPS = {
  oldTestament: [
    { name: 'Pentateuco', icon: 'flame-outline', abbrevs: ['gn', 'ex', 'lv', 'nm', 'dt'] },
    { name: 'Históricos', icon: 'shield-outline', abbrevs: ['js', 'jz', 'rt', '1sm', '2sm', '1rs', '2rs', '1cr', '2cr', 'ed', 'ne', 'et'] },
    { name: 'Poéticos', icon: 'musical-notes-outline', abbrevs: ['jó', 'sl', 'pv', 'ec', 'ct'] },
    { name: 'Profetas Maiores', icon: 'megaphone-outline', abbrevs: ['is', 'jr', 'lm', 'ez', 'dn'] },
    { name: 'Profetas Menores', icon: 'chatbubble-ellipses-outline', abbrevs: ['os', 'jl', 'am', 'ob', 'jn', 'mq', 'na', 'hc', 'sf', 'ag', 'zc', 'ml'] },
  ],
  newTestament: [
    { name: 'Evangelhos', icon: 'sunny-outline', abbrevs: ['mt', 'mc', 'lc', 'jo'] },
    { name: 'Histórico', icon: 'globe-outline', abbrevs: ['at'] },
    { name: 'Cartas de Paulo', icon: 'mail-outline', abbrevs: ['rm', '1co', '2co', 'gl', 'ef', 'fp', 'cl', '1ts', '2ts', '1tm', '2tm', 'tt', 'fm'] },
    { name: 'Cartas Gerais', icon: 'documents-outline', abbrevs: ['hb', 'tg', '1pe', '2pe', '1jo', '2jo', '3jo', 'jd'] },
    { name: 'Profético', icon: 'eye-outline', abbrevs: ['ap'] },
  ],
};

export const FONT_SIZES = {
  small: { label: 'Pequena', verse: 15, title: 18 },
  medium: { label: 'Média', verse: 18, title: 22 },
  large: { label: 'Grande', verse: 21, title: 26 },
  extraLarge: { label: 'Extra Grande', verse: 24, title: 30 },
};
