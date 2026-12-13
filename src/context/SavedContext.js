import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@kaydedilen_coinler';

const SavedContext = createContext();

export function SavedProvider({ children }) {
  const [savedCoins, setSavedCoins] = useState([]);

  useEffect(() => {
    loadSavedCoins();
  }, []);

  async function loadSavedCoins() {
    try {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      if (json !== null) {
        const parsed = JSON.parse(json);
        if (Array.isArray(parsed)) {
          setSavedCoins(parsed);
        }
      }
    } catch (error) {
      console.log('Kaydedilenler okunamadı:', error);
    }
  }

  async function saveToStorage(list) {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (error) {
      console.log('Kaydedilenler yazılamadı:', error);
    }
  }

  function isSaved(id) {
    return savedCoins.some((item) => item.id === id);
  }

  function toggleSave(coin) {
    if (!coin || !coin.id) {
      return;
    }

    let updatedList;
    if (isSaved(coin.id)) {
      updatedList = savedCoins.filter((item) => item.id !== coin.id);
    } else {
      updatedList = [...savedCoins, coin];
    }
    setSavedCoins(updatedList);
    saveToStorage(updatedList);
  }

  return (
    <SavedContext.Provider value={{ savedCoins, isSaved, toggleSave }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}
