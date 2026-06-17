import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { typography } from '../styles/typography';

export const DrawerContent = ({ 
  navigation, 
  onItemPress 
}) => {
  const menuItems = [
    { id: 'home', icon: '🏠', label: 'Inicio' },
    { id: 'plants', icon: '🌿', label: 'Plantas & Biodiversidad' },
    { id: 'chemical', icon: '🧪', label: 'Análisis Químico' },
    { id: 'videos', icon: '🎥', label: 'Contenido Visual' },
    { id: 'advice', icon: '💚', label: 'Consejos del Abuelo' },
    { id: 'glossary', icon: '📖', label: 'Vocabulario & Términos' },
    { id: 'reflections', icon: '✨', label: 'Reflexiones Sagradas' },
    { id: 'infography', icon: '📈', label: 'Infografía General' },
    { id: 'legal', icon: '⚖️', label: 'Información Legal' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>🌿</Text>
        <View>
          <Text style={styles.title}>Herbolaria Mazahua</Text>
          <Text style={styles.subtitle}>Sabiduría ancestral</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.menuList}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.menuItem}
            onPress={() => {
              onItemPress(item.id);
              if (item.id === 'home') {
                navigation.navigate('MainStack', {
                  screen: 'BottomTabs',
                  params: { screen: 'MainMenu' },
                });
              } else if (item.id === 'plants') {
                navigation.navigate('MainStack', {
                  screen: 'BottomTabs',
                  params: { screen: 'Plants' },
                });
              } else if (item.id === 'legal') {
                navigation.navigate('MainStack', {
                  screen: 'BottomTabs',
                  params: { screen: 'Legal' },
                });
              } else {
                navigation.navigate('MainStack', {
                  screen: item.id,
                });
              }
            }}
            activeOpacity={0.7}
          >
            <Text style={styles.itemIcon}>{item.icon}</Text>
            <Text style={styles.itemLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.decorationBottom}>🌱</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.creamSoft,
    paddingTop: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  logo: {
    fontSize: 48,
    marginRight: spacing.md,
  },
  title: {
    ...typography.h3,
    color: colors.greenNatural,
    fontWeight: '700',
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderLight,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.md,
  },
  menuList: {
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginVertical: spacing.sm,
  },
  itemIcon: {
    fontSize: 20,
    marginRight: spacing.md,
  },
  itemLabel: {
    ...typography.body,
    color: colors.textPrimary,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    alignItems: 'center',
  },
  decorationBottom: {
    fontSize: 32,
    opacity: 0.3,
  },
});
