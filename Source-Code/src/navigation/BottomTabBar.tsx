import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { AppText } from '../components';
import { TABS, TabKey } from './types';

type BottomTabBarProps = {
  activeTab: TabKey;
  onSelect: (tab: TabKey) => void;
};

export function BottomTabBar({ activeTab, onSelect }: BottomTabBarProps) {
  const { colors, radius, spacing } = useTheme();

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          paddingVertical: spacing.sm,
          paddingHorizontal: spacing.sm,
        },
      ]}
    >
      {TABS.map((tab) => {
        const active = tab.key === activeTab;
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onSelect(tab.key)}
            style={styles.tab}
          >
            <View
              style={[
                styles.pill,
                {
                  borderRadius: radius.pill,
                  backgroundColor: active ? colors.primaryContainer : 'transparent',
                  paddingHorizontal: spacing.md,
                  paddingVertical: spacing.xs,
                },
              ]}
            >
              <AppText
                variant="title"
                color={active ? colors.onPrimaryContainer : colors.textMuted}
              >
                {tab.symbol}
              </AppText>
            </View>
            <AppText
              variant="caption"
              color={active ? colors.primary : colors.textMuted}
              style={{ marginTop: 2 }}
            >
              {tab.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pill: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 48,
  },
});
