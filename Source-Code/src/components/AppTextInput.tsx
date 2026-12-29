import React, { useState } from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { useTheme } from '../theme';
import { AppText } from './AppText';

type AppTextInputProps = TextInputProps & {
  label: string;
  helperText?: string;
  error?: string;
};

export function AppTextInput({
  label,
  helperText,
  error,
  style,
  onFocus,
  onBlur,
  ...rest
}: AppTextInputProps) {
  const { colors, radius, spacing, typography } = useTheme();
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? colors.error
    : focused
    ? colors.primary
    : colors.borderStrong;

  return (
    <View style={{ marginBottom: spacing.md }}>
      <AppText variant="label" color={colors.textSecondary} style={{ marginBottom: spacing.xs }}>
        {label}
      </AppText>
      <TextInput
        placeholderTextColor={colors.textMuted}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        style={[
          styles.input,
          typography.body,
          {
            backgroundColor: colors.surface,
            color: colors.textPrimary,
            borderColor,
            borderWidth: focused || error ? 1.5 : 1,
            borderRadius: radius.md,
            paddingHorizontal: spacing.md,
          },
          style,
        ]}
        {...rest}
      />
      {error ? (
        <AppText variant="caption" color={colors.error} style={{ marginTop: spacing.xs }}>
          {error}
        </AppText>
      ) : helperText ? (
        <AppText variant="caption" color={colors.textMuted} style={{ marginTop: spacing.xs }}>
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 46,
    paddingVertical: 10,
  },
});
