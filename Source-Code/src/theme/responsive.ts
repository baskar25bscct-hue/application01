import { useWindowDimensions } from 'react-native';
import { spacing } from './spacing';

export type Breakpoint = 'compact' | 'medium' | 'expanded';

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  const breakpoint: Breakpoint =
    width >= 840 ? 'expanded' : width >= 600 ? 'medium' : 'compact';

  const horizontalPadding =
    breakpoint === 'expanded'
      ? spacing.xxl
      : breakpoint === 'medium'
      ? spacing.xl
      : spacing.lg;

  const contentMaxWidth = breakpoint === 'expanded' ? 880 : breakpoint === 'medium' ? 680 : width;

  return {
    width,
    height,
    breakpoint,
    isCompact: breakpoint === 'compact',
    isMedium: breakpoint === 'medium',
    isExpanded: breakpoint === 'expanded',
    horizontalPadding,
    contentMaxWidth,
    columns: breakpoint === 'expanded' ? 2 : 1,
  };
}
