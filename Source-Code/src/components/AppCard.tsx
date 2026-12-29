import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { useTheme } from '../theme';

type AppCardProps = ViewProps & {
  elevated?: boolean;
  padded?: boolean;
};

export function AppCard({
  elevated = false,
  padded = true,
  style,
  children,
  ...rest
}: AppCardProps) {
  const { colors, radius, shadows, spacing } = useTheme();
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: elevated ? colors.surfaceElevated : colors.surface,
          borderColor: colors.border,
          borderRadius: radius.lg,
          padding: padded ? spacing.lg : 0,
        },
        elevated ? shadows.md : shadows.sm,
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
  },
});
