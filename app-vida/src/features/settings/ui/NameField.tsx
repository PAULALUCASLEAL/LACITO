import { StyleSheet, TextInput } from 'react-native';

import { useTheme } from '@/ui/theme/ThemeProvider';
import { font, touch } from '@/ui/theme/tokens';

export function NameField({ value, onChange, onSubmit }: { value: string; onChange: (v: string) => void; onSubmit?: () => void }) {
  const { theme } = useTheme();
  return (
    <TextInput
      value={value}
      onChangeText={onChange}
      onSubmitEditing={onSubmit}
      placeholder="Nombre"
      placeholderTextColor={theme.muted}
      accessibilityLabel="Nombre"
      autoCapitalize="words"
      autoComplete="given-name"
      textContentType="givenName"
      returnKeyType="done"
      maxLength={40}
      style={[styles.input, { color: theme.ink, borderBottomColor: theme.line }]}
    />
  );
}

const styles = StyleSheet.create({
  input: { minHeight: touch + 4, fontSize: font.body + 2, borderBottomWidth: 1, padding: 0 },
});
