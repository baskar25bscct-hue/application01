import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppCard,
  AppHeader,
  AppSelect,
  AppText,
  ResponsiveContainer,
  StatusBadge,
} from '../components';
import { ThemeMode, useResponsive, useTheme } from '../theme';

export function ProfileScreen() {
  const { colors, mode, isDark, setMode, spacing, radius } = useTheme();
  const { breakpoint, width } = useResponsive();

  const swatches = [
    { name: 'Primary', hex: colors.primary },
    { name: 'Secondary', hex: colors.secondary },
    { name: 'Success', hex: colors.success },
    { name: 'Warning', hex: colors.warning },
    { name: 'Error', hex: colors.error },
    { name: 'Info', hex: colors.info },
  ];

  return (
    <ResponsiveContainer>
      <AppHeader
        title="Profile & Theme"
        subtitle="TransitMint design system controls"
        right={<StatusBadge label={isDark ? 'Dark' : 'Light'} tone="neutral" />}
      />

      <AppCard>
        <AppText variant="title" style={{ marginBottom: spacing.sm }}>
          Appearance
        </AppText>
        <AppSelect<ThemeMode>
          label="Color Theme"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'system', label: 'System' },
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
        />
        <AppText variant="caption" color={colors.textMuted}>
          Responsive breakpoint: {breakpoint} ({Math.round(width)}px)
        </AppText>
      </AppCard>

      <AppCard style={{ marginTop: spacing.md }}>
        <AppText variant="title" style={{ marginBottom: spacing.sm }}>
          Design System Colors
        </AppText>
        <View style={[styles.swatchGrid, { gap: spacing.sm }]}>
          {swatches.map((s) => (
            <View key={s.name} style={styles.swatchItem}>
              <View
                style={[
                  styles.swatchBox,
                  {
                    backgroundColor: s.hex,
                    borderRadius: radius.sm,
                    borderColor: colors.border,
                  },
                ]}
              />
              <AppText variant="caption" style={{ marginTop: 4 }}>
                {s.name}
              </AppText>
              <AppText variant="caption" color={colors.textMuted}>
                {s.hex}
              </AppText>
            </View>
          ))}
        </View>
      </AppCard>

      <AppCard style={{ marginTop: spacing.md }}>
        <AppText variant="title" style={{ marginBottom: spacing.sm }}>
          Typography Scale
        </AppText>
        <View style={{ gap: spacing.xs }}>
          <AppText variant="display">Display 32</AppText>
          <AppText variant="h1">Heading 1 — 26</AppText>
          <AppText variant="h2">Heading 2 — 20</AppText>
          <AppText variant="title">Title — 16</AppText>
          <AppText variant="body">Body — 15</AppText>
          <AppText variant="bodySmall" color={colors.textSecondary}>
            Body Small — 13
          </AppText>
          <AppText variant="caption" color={colors.textMuted}>
            Caption — 12
          </AppText>
        </View>
      </AppCard>
    </ResponsiveContainer>
  );
}

const styles = StyleSheet.create({
  swatchGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  swatchItem: {
    width: '30%',
    minWidth: 84,
  },
  swatchBox: {
    height: 36,
    borderWidth: 1,
  },
});
