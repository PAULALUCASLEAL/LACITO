import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import type { SQLiteDatabase } from 'expo-sqlite';

import { migrate } from '@/core/db/migrations';
import { ensureDefaultEventTypes } from '@/features/agenda/data/agendaRepo';
import { ThemeProvider, useTheme } from '@/ui/theme/ThemeProvider';

function Navigator() {
  const { theme } = useTheme();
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
