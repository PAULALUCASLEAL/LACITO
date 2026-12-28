import { ThemeList } from '@/features/settings/ui/ThemeList';
import { BackButton, Screen, Title } from '@/ui/components';

export default function ColorsScreen() {
  return (
    <Screen>
      <BackButton />
      <Title>Colores</Title>
      <ThemeList />
    </Screen>
  );
}
