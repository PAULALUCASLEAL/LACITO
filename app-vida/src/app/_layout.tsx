import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import type { SQLiteDatabase } from 'expo-sqlite';

import { migrate } from '@/core/db/migrations';
import { ensureDefaultEventTypes } from '@/features/agenda/data/agendaRepo';
import { getPreference } from '@/features/settings/data/preferences';
import { Onboarding } from '@/features/settings/ui/Onboarding';
import { ThemeProvider, useTheme } from '@/ui/theme/ThemeProvider';

function Navigator() {
  const { theme } = useTheme();
  const db = useSQLiteContext();
  // null while the preference is being read, so neither screen flashes.
  const [onboarded, setOnboarded] = useState<boolean | null>(null);
  useEffect(() => {
    void getPreference(db, 'onboarded').then((v) => setOnboarded(v === 'yes'));
  }, [db]);

  if (onboarded !== true) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.bg }}>
        <StatusBar style={theme.dark ? 'light' : 'dark'} />
        {onboarded === false ? <Onboarding onDone={() => setOnboarded(true)} /> : null}
      </View>
    );
  }
  return (
    <>
      <StatusBar style={theme.dark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.bg } }} />
    </>
  );
}

async function initDatabase(db: SQLiteDatabase) {
  await migrate(db);
  await ensureDefaultEventTypes(db);
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SQLiteProvider databaseName="bloom.db" onInit={initDatabase}>
        <ThemeProvider>
          <Navigator />
        </ThemeProvider>
      </SQLiteProvider>
    </SafeAreaProvider>
  );
}
