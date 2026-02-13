import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Button from '@/components/ui/Button';
import { colors, spacing, typography } from '@/constants/Theme';
import { clearAuthToken } from '@/lib/session';

export default function AppHomeScreen() {
  const handleSignOut = async () => {
    await clearAuthToken();
    router.replace('/(auth)/login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vaultly</Text>
      <Text style={styles.subtitle}>You are signed in.</Text>
      <Button title="Primary action" size="lg" onPress={() => {}} />
      <Button title="Sign out" variant="ghost" onPress={handleSignOut} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  title: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.xl,
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: typography.fonts.body,
    color: colors.textSecondary,
  },
});
