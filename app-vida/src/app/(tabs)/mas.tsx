import { useCallback, useState } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { getPreference } from '@/features/settings/data/preferences';
import { Row, Screen, Section, Title } from '@/ui/components';
import { useTheme } from '@/ui/theme/ThemeProvider';

export default function MoreScreen() {
  const router = useRouter();
  const db = useSQLiteContext();
  const { theme } = useTheme();
  const [name, setName] = useState('');
  useFocusEffect(
    useCallback(() => {
      void getPreference(db, 'name').then((n) => setName(n ?? ''));
    }, [db]),
  );
  return (
    <Screen>
      <Title>Más</Title>
      <Section>Ajustes</Section>
      <Row title="Nombre" right={name} chevron onPress={() => router.push('/nombre')} />
      <Row title="Colores" right={theme.name} chevron onPress={() => router.push('/colores')} />
    </Screen>
  );
}
