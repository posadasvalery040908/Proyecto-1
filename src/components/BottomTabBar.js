import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { typography } from '../styles/typography';

export const BottomTabBar = ({ state, descriptors, navigation }) => {
  const tabs = [
    { name: 'Plants', icon: '🌿', label: 'Plantas' },
    { name: 'MainMenu', icon: '🏠', label: 'Inicio' },
    { name: 'Legal', icon: '⚖️', label: 'Legal' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {tabs.map((tab, index) => {
          const isFocused = state.index === index;

          return (
            <TouchableOpacity
              key={tab.name}
              style={[styles.tab, isFocused && styles.tabActive]}
              onPress={() => {
                navigation.navigate(tab.name);
              }}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.icon,
                isFocused && styles.iconActive
              ]}>
                {tab.icon}
              </Text>
              <Text style={[
                styles.label,
                isFocused && styles.labelActive
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    backgroundColor: colors.creamSoft,
    paddingBottom: Platform.OS === 'ios' ? spacing.md : 0,
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 70,
    backgroundColor: colors.creamSoft,
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  tabActive: {
    backgroundColor: `${colors.greenNatural}15`,
    borderRadius: 12,
    marginHorizontal: spacing.sm,
  },
  icon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  iconActive: {
    fontSize: 28,
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
    fontSize: 11,
  },
  labelActive: {
    color: colors.greenNatural,
    fontWeight: '600',
  },
});
