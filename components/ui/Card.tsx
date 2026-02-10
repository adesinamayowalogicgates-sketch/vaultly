import { StyleSheet, View, ViewProps } from 'react-native';
import { colors, radius, shadows, spacing } from '@/constants/Theme';

type CardProps = ViewProps & {
  padded?: boolean;
  elevated?: boolean;
};

export default function Card({
  style,
  padded = true,
  elevated = true,
  ...props
}: CardProps) {
  return (
    <View
      style={[
        styles.base,
        padded ? styles.padded : null,
        elevated ? styles.elevated : null,
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  padded: {
    padding: spacing.md,
  },
  elevated: {
    ...shadows.sm,
  },
});
