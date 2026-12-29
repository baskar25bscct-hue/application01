import React from 'react';
import { Text, TextProps } from 'react-native';
import { TypographyVariant, useTheme } from '../theme';

type AppTextProps = TextProps & {
  variant?: TypographyVariant;
  color?: string;
};

export function AppText({ variant = 'body', color, style, ...rest }: AppTextProps) {
  const { colors, typography } = useTheme();
  return (
    <Text
      style={[
        typography[variant],
        { color: color ?? colors.textPrimary },
        style,
      ]}
      {...rest}
    />
  );
}
