import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { colors, spacing, typography } from '@/constants/Theme';
import { resetToSeed } from '@/lib/storage';

export default function SettingsScreen() {
  const handleReset = async () => {
    await resetToSeed();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Vaultly preferences and setup.</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Workspace</Text>
          <Card style={styles.card}>
            <Text style={styles.cardTitle}>Local-first demo data</Text>
            <Text style={styles.cardText}>
              Reset the demo products and activity list to the default sample set.
            </Text>
            <Button title="Reset demo data" variant="secondary" size="sm" onPress={handleReset} />
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Card style={styles.card}>
            <Text style={styles.cardTitle}>Vaultly</Text>
            <Text style={styles.cardText}>Mobile-first inventory tracking for small teams.</Text>
          </Card>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  title: {
    fontFamily: typography.fonts.headingBold,
    fontSize: typography.sizes.display,
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: spacing.xs,
    color: colors.textSecondary,
    fontFamily: typography.fonts.body,
  },
  section: {
    marginTop: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.fonts.bodySemi,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  card: {
    gap: spacing.sm,
  },
  cardTitle: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.fonts.bodySemi,
    color: colors.textPrimary,
  },
  cardText: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    fontFamily: typography.fonts.body,
  },
});
