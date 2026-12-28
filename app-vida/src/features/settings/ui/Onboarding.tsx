import { useState } from 'react';
import { Pressable, Text } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';

import { PrimaryButton, Screen, Title } from '@/ui/components';
import { useTheme } from '@/ui/theme/ThemeProvider';
import { setPreference } from '../data/preferences';
import { cleanName } from '../domain/profile';
import { NameField } from './NameField';
import { ThemeList } from './ThemeList';

/** First run: the person's name, then their colours. Nothing else is asked. */
export function Onboarding({ onDone }: { onDone: () => void }) {
  const db = useSQLiteContext();
  const { theme } = useTheme();
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState('');
  const clean = cleanName(name);

  const finish = async () => {
    if (!clean) return;
    await setPreference(db, 'name', clean);
    await setPreference(db, 'onboarded', 'yes');
    onDone();
  };

  if (step === 1) {
    return (
      <Screen footer={<PrimaryButton label="Siguiente" onPress={() => setStep(2)} disabled={!clean} />}>
        <Title caption="1 de 2">Nombre</Title>
        <NameField value={name} onChange={setName} onSubmit={() => clean && setStep(2)} />
      </Screen>
    );
  }
  return (
    <Screen footer={<PrimaryButton label="Empezar" onPress={() => void finish()} />}>
      <Pressable onPress={() => setStep(1)} accessibilityRole="button" accessibilityLabel="Volver" hitSlop={12} style={{ width: 44, height: 44, justifyContent: 'center', marginTop: -16, marginBottom: 8 }}>
        <Text style={{ fontSize: 22, color: theme.ink }}>‹</Text>
      </Pressable>
      <Title caption="2 de 2">Colores</Title>
      <ThemeList />
    </Screen>
  );
}
