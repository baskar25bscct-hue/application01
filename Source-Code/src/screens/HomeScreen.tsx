import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  ResponsiveContainer,
  StatusBadge,
} from '../components';
import { TabKey } from '../navigation/types';
import { useResponsive, useTheme } from '../theme';

type HomeScreenProps = {
  onOpenMint: () => void;
  onNavigate: (tab: TabKey) => void;
};

export function HomeScreen({ onOpenMint, onNavigate }: HomeScreenProps) {
  const { colors, spacing } = useTheme();
  const { columns } = useResponsive();

  return (
    <ResponsiveContainer>
      <AppHeader
        title="TransitMint"
        subtitle="Offline-first digital transit passes"
        right={<StatusBadge label="Synced" tone="success" />}
      />

      <View style={[styles.grid, { gap: spacing.md }]}>
        <AppCard elevated style={columns === 2 ? styles.half : undefined}>
          <StatusBadge label="Active Pass" tone="success" />
          <AppText variant="h2" style={{ marginTop: spacing.sm }}>
            Metro Monthly — Zone 1
          </AppText>
          <AppText variant="bodySmall" color={colors.textSecondary} style={{ marginTop: spacing.xs }}>
            Valid offline · Expires 31 Jan 2027
          </AppText>
          <View style={[styles.actions, { marginTop: spacing.lg, gap: spacing.sm }]}>
            <AppButton label="View Passes" onPress={() => onNavigate('passes')} size="sm" />
            <AppButton
              label="Mint New"
              variant="outline"
              onPress={onOpenMint}
              size="sm"
            />
          </View>
        </AppCard>

        <AppCard style={columns === 2 ? styles.half : undefined}>
          <AppText variant="title">Quick Actions</AppText>
          <AppText variant="bodySmall" color={colors.textSecondary} style={{ marginTop: spacing.xs }}>
            Browse cached routes, calculate fares, or queue a new pass offline.
          </AppText>
          <View style={[styles.actions, { marginTop: spacing.md, gap: spacing.sm }]}>
            <AppButton
              label="Routes & Fares"
              variant="secondary"
              onPress={() => onNavigate('routes')}
              size="sm"
            />
            <AppButton
              label="Theme & Sync"
              variant="ghost"
              onPress={() => onNavigate('profile')}
              size="sm"
            />
          </View>
        </AppCard>
      </View>

      <AppCard style={{ marginTop: spacing.md }}>
        <View style={styles.rowBetween}>
          <AppText variant="title">Offline Verification</AppText>
          <StatusBadge label="CRL Ready" tone="info" />
        </View>
        <AppText variant="bodySmall" color={colors.textSecondary} style={{ marginTop: spacing.xs }}>
          Cached routes, fare tables, and public verification keys remain available with zero connectivity.
        </AppText>
      </AppCard>
    </ResponsiveContainer>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  half: {
    flex: 1,
    minWidth: 280,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
});
