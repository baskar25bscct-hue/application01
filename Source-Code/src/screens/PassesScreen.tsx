import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppButton,
  AppCard,
  AppHeader,
  AppSelect,
  AppText,
  BadgeTone,
  EmptyState,
  ResponsiveContainer,
  StatusBadge,
} from '../components';
import { useTheme } from '../theme';

type PassFilter = 'all' | 'active' | 'pending' | 'expired';

type PassRecord = {
  id: string;
  title: string;
  status: Exclude<PassFilter, 'all'>;
  expires: string;
  tone: BadgeTone;
};

const SAMPLE_PASSES: PassRecord[] = [
  { id: 'TM-1024', title: 'Metro Monthly — Zone 1', status: 'active', expires: '31 Jan 2027', tone: 'success' },
  { id: 'TM-1029', title: 'Airport Express Day Pass', status: 'pending', expires: 'Pending Sync', tone: 'warning' },
  { id: 'TM-0988', title: 'Campus Shuttle Weekly', status: 'expired', expires: '12 Dec 2026', tone: 'neutral' },
];

type PassesScreenProps = {
  onOpenMint: () => void;
};

export function PassesScreen({ onOpenMint }: PassesScreenProps) {
  const { colors, spacing } = useTheme();
  const [filter, setFilter] = useState<PassFilter>('all');

  const passes = useMemo(
    () => (filter === 'all' ? SAMPLE_PASSES : SAMPLE_PASSES.filter((p) => p.status === filter)),
    [filter],
  );

  return (
    <ResponsiveContainer>
      <AppHeader
        title="Passes"
        subtitle="Active, pending-sync & expired"
        right={<AppButton label="+ Mint" size="sm" onPress={onOpenMint} />}
      />

      <AppSelect<PassFilter>
        value={filter}
        onChange={setFilter}
        options={[
          { value: 'all', label: 'All' },
          { value: 'active', label: 'Active' },
          { value: 'pending', label: 'Pending' },
          { value: 'expired', label: 'Expired' },
        ]}
      />

      {passes.length === 0 ? (
        <EmptyState
          title="No passes here"
          description="Mint a new pass to keep it available offline."
          actionLabel="Mint Pass"
          onAction={onOpenMint}
        />
      ) : (
        <View style={{ gap: spacing.md }}>
          {passes.map((pass) => (
            <AppCard key={pass.id}>
              <View style={styles.rowBetween}>
                <AppText variant="mono" color={colors.textMuted}>
                  {pass.id}
                </AppText>
                <StatusBadge label={pass.status.toUpperCase()} tone={pass.tone} />
              </View>
              <AppText variant="title" style={{ marginTop: spacing.sm }}>
                {pass.title}
              </AppText>
              <AppText variant="bodySmall" color={colors.textSecondary} style={{ marginTop: spacing.xs }}>
                {pass.expires}
              </AppText>
            </AppCard>
          ))}
        </View>
      )}
    </ResponsiveContainer>
  );
}

const styles = StyleSheet.create({
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
});
