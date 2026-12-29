import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  AppTextInput,
  EmptyState,
  ResponsiveContainer,
  StatusBadge,
} from '../components';
import { useTheme } from '../theme';

type RouteItem = {
  code: string;
  name: string;
  stops: number;
  fare: string;
};

const SAMPLE_ROUTES: RouteItem[] = [
  { code: 'M1', name: 'Central Station → Tech Park', stops: 12, fare: '₹45' },
  { code: 'B24', name: 'Airport Express Loop', stops: 8, fare: '₹120' },
  { code: 'C7', name: 'University Campus Shuttle', stops: 6, fare: '₹20' },
];

type RoutesScreenProps = {
  onOpenMint: () => void;
};

export function RoutesScreen({ onOpenMint }: RoutesScreenProps) {
  const { colors, spacing } = useTheme();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_ROUTES;
    return SAMPLE_ROUTES.filter(
      (r) => r.name.toLowerCase().includes(q) || r.code.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <ResponsiveContainer>
      <AppHeader
        title="Routes"
        subtitle="Cached offline timetable & fares"
      />

      <AppTextInput
        label="Search routes"
        placeholder="e.g. M1, Airport, Campus..."
        value={query}
        onChangeText={setQuery}
        helperText="Filtering local cached routes"
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching routes"
          description="Try clearing your search or checking another route code."
          actionLabel="Clear Search"
          onAction={() => setQuery('')}
        />
      ) : (
        <View style={{ gap: spacing.md }}>
          {filtered.map((route) => (
            <AppCard key={route.code}>
              <View style={styles.rowBetween}>
                <StatusBadge label={route.code} tone="info" />
                <AppText variant="mono" color={colors.primary}>
                  {route.fare}
                </AppText>
              </View>
              <AppText variant="title" style={{ marginTop: spacing.sm }}>
                {route.name}
              </AppText>
              <View style={[styles.rowBetween, { marginTop: spacing.xs }]}>
                <AppText variant="bodySmall" color={colors.textSecondary}>
                  {route.stops} stops
                </AppText>
                <AppButton
                  label="Mint Pass"
                  variant="outline"
                  size="sm"
                  onPress={onOpenMint}
                />
              </View>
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
