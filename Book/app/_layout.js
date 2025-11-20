// app/_layout.js
import React from 'react';
import { Stack } from 'expo-router';

/**
 * Layout principal al aplicației CookBook.
 * Expo Router folosește acest component pentru a crea automat un Stack Navigator
 * pe baza structurii de fișiere din folderul /app.
 */
export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,       // afișează header-ul implicit pe toate ecranele
        headerTitleAlign: 'center',
        headerStyle: { backgroundColor: '#f2f2f2' },
        headerTintColor: '#333', // culoarea textului în header
      }}
    />
  );
}


