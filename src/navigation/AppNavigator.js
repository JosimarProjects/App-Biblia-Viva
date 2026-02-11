import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

import HomeScreen from '../screens/HomeScreen';
import BibleScreen from '../screens/BibleScreen';
import ChapterSelectScreen from '../screens/ChapterSelectScreen';
import ReadingScreen from '../screens/ReadingScreen';
import SearchScreen from '../screens/SearchScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function BibleStack() {
  const { colors } = useTheme();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="Books" component={BibleScreen} options={{ title: 'Bíblia' }} />
      <Stack.Screen name="ChapterSelect" component={ChapterSelectScreen} options={{ title: 'Capítulos' }} />
      <Stack.Screen name="Reading" component={ReadingScreen} options={{ title: '' }} />
    </Stack.Navigator>
  );
}

function HomeStack() {
  const { colors } = useTheme();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Reading" component={ReadingScreen} options={{ title: '' }} />
    </Stack.Navigator>
  );
}

const TAB_ICONS = {
  'Início': { focused: 'home', unfocused: 'home-outline' },
  'BíbliaTab': { focused: 'book', unfocused: 'book-outline' },
  'Busca': { focused: 'search', unfocused: 'search-outline' },
  'Favoritos': { focused: 'heart', unfocused: 'heart-outline' },
  'Ajustes': { focused: 'settings', unfocused: 'settings-outline' },
};

export default function AppNavigator() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const icons = TAB_ICONS[route.name];
          return <Ionicons name={focused ? icons.focused : icons.unfocused} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.secondary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerShadowVisible: false,
      })}
    >
      <Tab.Screen name="Início" component={HomeStack} options={{ headerShown: false }} />
      <Tab.Screen name="BíbliaTab" component={BibleStack} options={{ headerShown: false, title: 'Bíblia' }} />
      <Tab.Screen name="Busca" component={SearchScreen} />
      <Tab.Screen name="Favoritos" component={FavoritesScreen} />
      <Tab.Screen name="Ajustes" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
