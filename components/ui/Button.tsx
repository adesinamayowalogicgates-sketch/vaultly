import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors, radius, spacing, typography } from '@/constants/Theme';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  disabled?: boolean;
  haptic?: boolean;
};

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  disabled,
  haptic = variant === 'primary',
}: ButtonProps) {
  const handlePress = () => {
    if (haptic) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => null);
    }
    onPress?.();
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        styles[size],
        pressed && !disabled ? styles.pressed : null,
        disabled ? styles.disabled : null,
      ]}
    >
      {icon ? icon : null}
      <Text
        style={[
          styles.label,
          styles[`label_${variant}`],
          styles[`label_${size}`],
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  primary: {
    backgroundColor: colors.accent,
  },
  secondary: {
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: '#CFE6E0',
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
  sm: {
    paddingVertical: 8,
    paddingHorizontal: spacing.md,
  },
  md: {
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
  },
  lg: {
    paddingVertical: 14,
    paddingHorizontal: spacing.xl,
  },
  label: {
    fontFamily: typography.fonts.bodySemi,
  },
  label_primary: {
    color: '#fff',
    fontSize: typography.sizes.sm,
  },
  label_secondary: {
    color: colors.accent,
    fontSize: typography.sizes.sm,
  },
  label_ghost: {
    color: colors.textPrimary,
    fontSize: typography.sizes.sm,
  },
  label_sm: {
    fontSize: typography.sizes.xs,
  },
  label_md: {
    fontSize: typography.sizes.sm,
  },
  label_lg: {
    fontSize: typography.sizes.md,
  },
  pressed: {
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.6,
  },
});
