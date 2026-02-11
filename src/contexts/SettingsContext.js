import React, { createContext, useState, useEffect, useContext } from 'react';
import { DEFAULT_VERSION, FONT_SIZES } from '../utils/constants';
import { getSettings, saveSettings } from '../utils/storage';

const SettingsContext = createContext();

export function SettingsProvider({ children }) {
  const [version, setVersion] = useState(DEFAULT_VERSION);
  const [fontSizeKey, setFontSizeKey] = useState('medium');

  useEffect(() => {
    getSettings().then((s) => {
      if (s?.version) setVersion(s.version);
      if (s?.fontSizeKey) setFontSizeKey(s.fontSizeKey);
    });
  }, []);

  const changeVersion = async (v) => {
    setVersion(v);
    const settings = (await getSettings()) || {};
    await saveSettings({ ...settings, version: v });
  };

  const changeFontSize = async (key) => {
    setFontSizeKey(key);
    const settings = (await getSettings()) || {};
    await saveSettings({ ...settings, fontSizeKey: key });
  };

  const fontSize = FONT_SIZES[fontSizeKey];

  return (
    <SettingsContext.Provider value={{ version, changeVersion, fontSizeKey, changeFontSize, fontSize }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
