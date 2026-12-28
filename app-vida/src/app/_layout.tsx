import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { migrate } from '@/core/db/migrations';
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

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SQLiteProvider databaseName="bloom.db" onInit={migrate}>
        <ThemeProvider>
          <Navigator />
        </ThemeProvider>
      </SQLiteProvider>
    </SafeAreaProvider>
  );
}
