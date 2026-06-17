import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { typography } from '../styles/typography';
import { globalStyles } from '../styles/globalStyles';
import { Header } from '../components/Header';
import chemicalTestsData from '../data/chemicalTests.json';

export const ChemicalTestsScreen = ({ navigation }) => {
  const handleMenuPress = () => {
    navigation.openDrawer();
  };

  return (
    <View style={styles.container}>
      <Header
        title="Análisis Químico"
        onMenuPress={handleMenuPress}
        showMenu={true}
      />

      <ScrollView
        style={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pruebas Realizadas</Text>

          {chemicalTestsData.map((test) => (
            <View key={test.id} style={styles.testCard}>
              <View style={styles.testInfo}>
                <Text style={styles.testName}>{test.nombrePrueba}</Text>
                <Text style={styles.testResult}>
                  Resultado: <Text style={styles.resultValue}>{test.resultado}</Text>
                </Text>
                <Text style={styles.testSpec}>{test.especificaciones}</Text>
              </View>

              <View style={styles.testImageContainer}>
                <Image
                  source={{ uri: test.imagen }}
                  style={styles.testImage}
                />
              </View>
            </View>
          ))}
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...globalStyles.container,
    paddingBottom: 80,
  },
  scrollContent: {
    flex: 1,
  },
  section: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
  },
  sectionTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    fontWeight: '600',
    marginBottom: spacing.lg,
  },
  testCard: {
    backgroundColor: colors.whiteClear,
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  testInfo: {
    marginBottom: spacing.md,
  },
  testName: {
    ...typography.h3,
    color: colors.greenNatural,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  testResult: {
    ...typography.body,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  resultValue: {
    fontWeight: '600',
    color: colors.greenNatural,
  },
  testSpec: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  testImageContainer: {
    width: '100%',
    height: 200,
    backgroundColor: colors.creamSoft,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: spacing.md,
  },
  testImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  spacer: {
    height: spacing.xl,
  },
});
