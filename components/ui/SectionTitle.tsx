import { StyleSheet, Text } from 'react-native';
import { colors, spacing, typography } from '@/constants/Theme';

type SectionTitleProps = {
  title: string;
  subtitle?: string;
};

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <Text style={styles.title}>
      {title}
      {subtitle ? <Text style={styles.subtitle}>{`  ${subtitle}`}</Text> : null}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: typography.fonts.bodySemi,
    fontSize: typography.sizes.md,
    color: colors.textPrimary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
});
