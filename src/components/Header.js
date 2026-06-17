import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { typography } from '../styles/typography';

export const Header = ({ title, onMenuPress, showMenu = true, onBackPress, showBack = false }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.leftContent}>
          {showBack ? (
            <TouchableOpacity onPress={onBackPress} style={styles.iconButton}>
              <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>
          ) : null}
        </View>
        
        <Text style={styles.title}>{title}</Text>
        
        <View style={styles.rightContent}>
          {showMenu ? (
            <TouchableOpacity onPress={onMenuPress} style={styles.iconButton}>
              <Text style={styles.menuIcon}>📌</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.creamSoft,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    height: 60,
  },
  leftContent: {
    width: 40,
  },
  rightContent: {
    width: 40,
    alignItems: 'flex-end',
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  iconButton: {
    padding: spacing.sm,
  },
  menuIcon: {
    fontSize: 10 ,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  backIcon: {
    fontSize: 24,
    color: colors.greenNatural,
    fontWeight: '600',
  },
});
