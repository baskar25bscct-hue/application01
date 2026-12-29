import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { AppButton } from './AppButton';
import { AppText } from './AppText';

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const { colors, radius, spacing } = useTheme();
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surfaceVariant,
          borderColor: colors.border,
          borderRadius: radius.lg,
          padding: spacing.xl,
        },
      ]}
    >
      <AppText variant="title" style={styles.center}>
        {title}
      </AppText>
      <AppText
        variant="bodySmall"
        color={colors.textSecondary}
        style={[styles.center, { marginTop: spacing.xs }]}
      >
        {description}
      </AppText>
      {actionLabel && onAction ? (
        <View style={{ marginTop: spacing.md }}>
          <AppButton label={actionLabel} onPress={onAction} size="sm" />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    alignItems: 'center',
  },
  center: {
    textAlign: 'center',
  },
});
