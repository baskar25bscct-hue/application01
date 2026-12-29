import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { AppText } from './AppText';

type AppHeaderProps = {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
};

export function AppHeader({ title, subtitle, right }: AppHeaderProps) {
  const { colors, spacing } = useTheme();
  return (
    <View style={[styles.row, { marginBottom: spacing.md }]}>
      <View style={styles.textBlock}>
        <AppText variant="h1">{title}</AppText>
        {subtitle ? (
          <AppText variant="bodySmall" color={colors.textSecondary} style={{ marginTop: 2 }}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {right ? <View style={{ marginLeft: spacing.md }}>{right}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  textBlock: {
    flex: 1,
  },
});
