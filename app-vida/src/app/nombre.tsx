import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { getPreference, setPreference } from '@/features/settings/data/preferences';
import { cleanName } from '@/features/settings/domain/profile';
import { NameField } from '@/features/settings/ui/NameField';
import { BackButton, PrimaryButton, Screen, Title } from '@/ui/components';

export default function NameScreen() {
  const db = useSQLiteContext();
  const router = useRouter();
  const [name, setName] = useState('');
  useEffect(() => {
    void getPreference(db, 'name').then((n) => setName(n ?? ''));
  }, [db]);
  const clean = cleanName(name);
  const save = async () => {
    if (!clean) return;
    await setPreference(db, 'name', clean);
    router.back();
  };
  return (
    <Screen footer={<PrimaryButton label="Guardar" onPress={() => void save()} disabled={!clean} />}>
      <BackButton />
      <Title>Nombre</Title>
      <NameField value={name} onChange={setName} onSubmit={() => void save()} />
    </Screen>
  );
}
