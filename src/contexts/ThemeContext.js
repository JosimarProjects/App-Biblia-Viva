import React, { createContext, useState, useEffect, useContext } from 'react';
import { useColorScheme } from 'react-native';
import { COLORS } from '../utils/constants';
import { getSettings, saveSettings } from '../utils/storage';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    getSettings().then((s) => {
      if (s?.theme) {
        setIsDark(s.theme === 'dark');
      } else {
        setIsDark(systemScheme === 'dark');
      }
    });
  }, []);

  const toggleTheme = async () => {
    const newVal = !isDark;
    setIsDark(newVal);
    const settings = (await getSettings()) || {};
    await saveSettings({ ...settings, theme: newVal ? 'dark' : 'light' });
  };

  const colors = isDark ? COLORS.dark : COLORS.light;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
