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
import reflectionsData from '../data/reflections.json';
import plantsData from '../data/plants.json';

export const ReflectionLetterScreen = ({ navigation }) => {
  const handleMenuPress = () => {
    navigation.openDrawer();
  };

  const getPlantById = (id) => {
    return plantsData.find(plant => plant.id === id);
  };

  return (
    <View style={styles.container}>
      <Header
        title="Reflexiones"
        onMenuPress={handleMenuPress}
        showMenu={true}
      />

      <ScrollView
        style={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
      >
        <View style={styles.spacerTop} />

        {reflectionsData.map((reflection) => {
          const plant = getPlantById(reflection.idPlanta);
          return (
            <View key={reflection.id} style={styles.reflectionCard}>
              <View style={styles.cardContent}>
                {plant && (
                  <View style={styles.imageContainer}>
                    <Image
                      source={{ uri: plant.imagen }}
                      style={styles.plantImage}
                    />
                  </View>
                )}

                <Text style={styles.plantName}>{reflection.nombrePlanta}</Text>

                <Text style={styles.reflectionText}>
                  "{reflection.reflexion}"
                </Text>
              </View>
            </View>
          );
        })}

        <View style={styles.spacerBottom} />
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
  spacerTop: {
    height: spacing.md,
  },
  reflectionCard: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.md,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.creamSoft,
    borderWidth: 1,
    borderColor: colors.borderLight,
    ...globalStyles.shadowSmall,
  },
  cardContent: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  imageContainer: {
    width: 150,
    height: 150,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.whiteClear,
    marginBottom: spacing.lg,
    ...globalStyles.shadowSmall,
  },
  plantImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  plantName: {
    ...typography.h2,
    color: colors.greenNatural,
    fontWeight: '700',
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  reflectionText: {
    ...typography.body,
    color: colors.textPrimary,
    fontStyle: 'italic',
    lineHeight: 24,
    textAlign: 'center',
    paddingHorizontal: spacing.md,
  },
  spacerBottom: {
    height: spacing.xl,
  },
});
