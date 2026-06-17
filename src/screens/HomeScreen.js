import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
} from 'react-native';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { typography } from '../styles/typography';
import { globalStyles } from '../styles/globalStyles';

export const HomeScreen = ({ navigation }) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleStart = () => {
    navigation.replace('MainApp');
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        {/* Logo Section */}
        <View style={styles.logoSection}>
          <Text style={styles.logoIcon}>🌿</Text>
          <Text style={styles.logoTitle}>Herbolaria Mazahua</Text>
          <Text style={styles.logoSubtitle}>Sabiduría ancestral, bienestar natural.</Text>
        </View>

        {/* Decorative Elements */}
        <View style={styles.decorationTop}>
          <Text style={styles.decoration}>🌱</Text>
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          <View style={styles.illustrationPlaceholder}>
            <Text style={styles.illustrationText}>🌾</Text>
          </View>
          
          <Text style={styles.tagline}>
            Conecta con la sabiduría de la naturaleza
          </Text>
        </View>

        {/* CTA Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleStart}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Comenzar</Text>
        </TouchableOpacity>

        {/* Decorative Elements Bottom */}
        <View style={styles.decorationBottom}>
          <Text style={styles.decoration}>🌱</Text>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...globalStyles.container,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  content: {
    width: '100%',
    alignItems: 'center',
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  logoTitle: {
    ...typography.h1,
    color: colors.greenNatural,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  logoSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  decorationTop: {
    marginBottom: spacing.xl,
    opacity: 0.3,
  },
  mainContent: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  illustrationPlaceholder: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  illustrationText: {
    fontSize: 120,
  },
  tagline: {
    ...typography.subtitle,
    color: colors.textPrimary,
    textAlign: 'center',
    maxWidth: 280,
  },
  button: {
    backgroundColor: colors.greenNatural,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 12,
    width: '70%',
    alignItems: 'center',
    ...globalStyles.shadowSmall,
  },
  buttonText: {
    ...typography.subtitle,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  decorationBottom: {
    marginTop: spacing.xl,
    opacity: 0.3,
  },
  decoration: {
    fontSize: 32,
  },
});
