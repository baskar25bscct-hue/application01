export type TabKey = 'home' | 'routes' | 'passes' | 'profile';

export type TabItem = {
  key: TabKey;
  label: string;
  symbol: string;
};

export const TABS: TabItem[] = [
  { key: 'home', label: 'Home', symbol: '⌂' },
  { key: 'routes', label: 'Routes', symbol: '⇄' },
  { key: 'passes', label: 'Passes', symbol: '▣' },
  { key: 'profile', label: 'Profile', symbol: '◉' },
];
