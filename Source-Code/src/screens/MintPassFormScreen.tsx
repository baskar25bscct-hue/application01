import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppButton,
  AppCard,
  AppHeader,
  AppSelect,
  AppText,
  AppTextInput,
  ResponsiveContainer,
  StatusBadge,
} from '../components';
import { useTheme } from '../theme';

type PassTier = 'day' | 'week' | 'month';

const TIER_PRICE: Record<PassTier, string> = {
  day: '₹90',
  week: '₹420',
  month: '₹1,450',
};

type MintPassFormScreenProps = {
  onClose: () => void;
};

export function MintPassFormScreen({ onClose }: MintPassFormScreenProps) {
  const { colors, spacing } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [tier, setTier] = useState<PassTier>('month');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);

  const handleSubmit = () => {
    if (!name.trim()) {
      setError('Commuter name is required.');
      return;
    }
    setError(undefined);
    setSubmitted(true);
  };

  return (
    <ResponsiveContainer>
      <AppHeader
        title="Mint Pass"
        subtitle="Design system form preview"
        right={<AppButton label="Close" variant="ghost" size="sm" onPress={onClose} />}
      />

      {submitted ? (
        <AppCard>
          <StatusBadge label="Queued Offline" tone="warning" />
          <AppText variant="h2" style={{ marginTop: spacing.sm }}>
            Pass Request Created
          </AppText>
          <AppText variant="bodySmall" color={colors.textSecondary} style={{ marginTop: spacing.xs }}>
            {name} · {tier.toUpperCase()} tier ({TIER_PRICE[tier]}). In full sync mode this writes to `sync_outbox`.
          </AppText>
          <View style={{ marginTop: spacing.lg }}>
            <AppButton label="Back to App" onPress={onClose} fullWidth />
          </View>
        </AppCard>
      ) : (
        <AppCard>
          <AppTextInput
            label="Commuter Name"
            placeholder="Enter full name"
            value={name}
            onChangeText={(text) => {
              setName(text);
              if (error) setError(undefined);
            }}
            error={error}
          />
          <AppTextInput
            label="Receipt Email (optional)"
            placeholder="commuter@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            helperText="Used only for synced digital receipts"
          />
          <AppSelect<PassTier>
            label="Pass Tier"
            value={tier}
            onChange={setTier}
            options={[
              { value: 'day', label: 'Day · ₹90' },
              { value: 'week', label: 'Week · ₹420' },
              { value: 'month', label: 'Month · ₹1,450' },
            ]}
          />
          <View style={[styles.summary, { borderTopColor: colors.divider, paddingTop: spacing.md }]}>
            <AppText variant="bodySmall" color={colors.textSecondary}>
              Total due
            </AppText>
            <AppText variant="h2" color={colors.primary}>
              {TIER_PRICE[tier]}
            </AppText>
          </View>
          <View style={{ marginTop: spacing.lg, gap: spacing.sm }}>
            <AppButton label="Queue Pass Mint" onPress={handleSubmit} fullWidth />
            <AppButton label="Cancel" variant="outline" onPress={onClose} fullWidth />
          </View>
        </AppCard>
      )}
    </ResponsiveContainer>
  );
}

const styles = StyleSheet.create({
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
  },
});
