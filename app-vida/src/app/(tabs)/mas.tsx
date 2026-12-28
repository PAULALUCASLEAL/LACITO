import { useRouter } from 'expo-router';

import { Row, Screen, Section, Title } from '@/ui/components';
import { useTheme } from '@/ui/theme/ThemeProvider';

export default function MoreScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  return (
    <Screen>
      <Title>Más</Title>
      <Section>Ajustes</Section>
      <Row title="Colores" right={theme.name} chevron onPress={() => router.push('/colores')} />
    </Screen>
  );
}
