import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useResponsive, useTheme } from '../theme';

type ResponsiveContainerProps = {
  children: React.ReactNode;
  scroll?: boolean;
};

export function ResponsiveContainer({
  children,
  scroll = true,
}: ResponsiveContainerProps) {
  const { colors, spacing } = useTheme();
  const { horizontalPadding, contentMaxWidth } = useResponsive();

  const inner = (
    <View
      style={[
        styles.inner,
        {
          width: '100%',
          maxWidth: contentMaxWidth,
          paddingHorizontal: horizontalPadding,
          paddingTop: spacing.lg,
          paddingBottom: spacing.xxl,
        },
      ]}
    >
      {children}
    </View>
  );

  if (!scroll) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        {inner}
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      {inner}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    flexGrow: 1,
  },
  inner: {
    alignSelf: 'center',
  },
});
