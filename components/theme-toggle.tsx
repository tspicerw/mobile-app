import { useTheme } from '@/contexts/theme-context';
import { Pressable, StyleSheet } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Pressable onPress={toggleTheme}>
      <ThemedView style={styles.container}>
        <ThemedText style={styles.icon}>
          {theme === 'light' ? '🌙' : '☀️'}
        </ThemedText>
        <ThemedText style={styles.text}>
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  icon: {
    fontSize: 24,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});
