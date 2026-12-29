import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { AppText } from './AppText';

export type SelectOption<T extends string> = {
  value: T;
  label: string;
};

type AppSelectProps<T extends string> = {
  label?: string;
  options: SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
};

export function AppSelect<T extends string>({
  label,
  options,
  value,
  onChange,
}: AppSelectProps<T>) {
  const { colors, radius, spacing } = useTheme();
  return (
    <View style={{ marginBottom: spacing.md }}>
      {label ? (
        <AppText variant="label" color={colors.textSecondary} style={{ marginBottom: spacing.xs }}>
          {label}
        </AppText>
      ) : null}
      <View style={[styles.row, { gap: spacing.sm }]}>
        {options.map((opt) => {
          const selected = opt.value === value;
          return (
            <Pressable
              key={opt.value}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onChange(opt.value)}
              style={[
                styles.chip,
                {
                  borderRadius: radius.pill,
                  backgroundColor: selected ? colors.primary : colors.surfaceVariant,
                  borderColor: selected ? colors.primary : colors.border,
                  paddingHorizontal: spacing.md,
                  paddingVertical: spacing.sm,
                },
              ]}
            >
              <AppText
                variant="caption"
                color={selected ? colors.onPrimary : colors.textSecondary}
              >
                {opt.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    borderWidth: 1,
  },
});
