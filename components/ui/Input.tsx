import { useState } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { colors, radius, spacing, typography } from '@/constants/Theme';

type InputProps = TextInputProps & {
  label?: string;
  helper?: string;
};

export default function Input({ label, helper, style, onFocus, onBlur, ...props }: InputProps) {
  const [focused, setFocused] = useState(false);

  const handleFocus = (event: any) => {
    setFocused(true);
    onFocus?.(event);
  };

  const handleBlur = (event: any) => {
    setFocused(false);
    onBlur?.(event);
  };

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        placeholderTextColor="#A8A3A0"
        style={[styles.input, focused ? styles.inputFocused : null, style]}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...props}
      />
      {helper ? <Text style={styles.helper}>{helper}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  label: {
    fontFamily: typography.fonts.bodySemi,
    fontSize: typography.sizes.xs,
    color: colors.textPrimary,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    fontSize: typography.sizes.sm,
    color: colors.textPrimary,
    backgroundColor: colors.surface,
    fontFamily: typography.fonts.body,
  },
  inputFocused: {
    borderColor: colors.accent,
    shadowColor: '#0D0D0D',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  helper: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
  },
});
