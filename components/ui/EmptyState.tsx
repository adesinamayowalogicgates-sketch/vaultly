import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Package } from 'lucide-react-native';
import Button from '@/components/ui/Button';
import { colors, radius, spacing, typography } from '@/constants/Theme';

type EmptyStateProps = {
  icon?: ReactNode;
  title: string;
  description: string;
  ctaLabel?: string;
  onPress?: () => void;
};

export default function EmptyState({
  icon,
  title,
  description,
  ctaLabel,
  onPress,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        {icon ?? <Package size={22} color={colors.accent} />}
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {ctaLabel ? (
        <Button title={ctaLabel} onPress={onPress} size="sm" />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: typography.fonts.bodySemi,
    fontSize: typography.sizes.md,
    color: colors.textPrimary,
  },
  description: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
