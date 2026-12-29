import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  HomeScreen,
  MintPassFormScreen,
  PassesScreen,
  ProfileScreen,
  RoutesScreen,
} from '../screens';
import { BottomTabBar } from './BottomTabBar';
import { TabKey } from './types';

export function AppNavigator() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [showMintForm, setShowMintForm] = useState(false);

  const handleTabSelect = (tab: TabKey) => {
    setShowMintForm(false);
    setActiveTab(tab);
  };

  const renderScreen = () => {
    if (showMintForm) {
      return <MintPassFormScreen onClose={() => setShowMintForm(false)} />;
    }
    switch (activeTab) {
      case 'routes':
        return <RoutesScreen onOpenMint={() => setShowMintForm(true)} />;
      case 'passes':
        return <PassesScreen onOpenMint={() => setShowMintForm(true)} />;
      case 'profile':
        return <ProfileScreen />;
      case 'home':
      default:
        return (
          <HomeScreen
            onOpenMint={() => setShowMintForm(true)}
            onNavigate={handleTabSelect}
          />
        );
    }
  };

  return (
    <View style={styles.root}>
      <View style={styles.content}>{renderScreen()}</View>
      <BottomTabBar activeTab={activeTab} onSelect={handleTabSelect} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
