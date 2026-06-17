import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { typography } from '../styles/typography';
import { globalStyles } from '../styles/globalStyles';
import { Header } from '../components/Header';

const CATEGORIES = [
  { id: 'plants', icon: '🌿', label: 'Plantas', color: colors.greenNatural },
  { id: 'tea', icon: '☕', label: 'Té', color: colors.yellowWarm },
  { id: 'tinctures', icon: '🧴', label: 'Tinturas', color: colors.beigEarth },
  { id: 'pomades', icon: '🧴', label: 'Pomadas', color: colors.orangeEnergy },
  { id: 'oils', icon: '🫗', label: 'Aceites', color: colors.beigEarth },
  { id: 'baths', icon: '🛁', label: 'Baños', color: colors.yellowWarm },
];

const POPULAR_PLANTS = [
  {
    id: 1,
    name: 'Manzanilla',
    description: 'Relajante natural',
    icon: '🌼',
  },
  {
    id: 2,
    name: 'Hierbabuena',
    description: 'Digestiva',
    icon: '🌿',
  },
];

export const MainMenuScreen = ({ navigation }) => {
  const handleMenuPress = () => {
    navigation.openDrawer();
  };

  const handleCategoryPress = (categoryId) => {
    if (categoryId === 'plants') {
      navigation.navigate('Plants');
    }
  };

  const renderCategoryCard = ({ item }) => (
    <TouchableOpacity
      style={[styles.categoryCard, { backgroundColor: item.color }]}
      onPress={() => handleCategoryPress(item.id)}
      activeOpacity={0.7}
    >
      <Text style={styles.categoryIcon}>{item.icon}</Text>
      <Text style={styles.categoryLabel}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Inicio"
        onMenuPress={handleMenuPress}
        showMenu={true}
      />

      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Featured Banner */}
        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>
              Conecta con la sabiduría de la naturaleza
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Plants')}
              style={styles.bannerButton}
            >
              <Text style={styles.bannerButtonText}>Ver todos</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categorías</Text>
          <FlatList
            data={CATEGORIES}
            renderItem={renderCategoryCard}
            keyExtractor={item => item.id}
            numColumns={3}
            scrollEnabled={false}
            columnWrapperStyle={styles.categoryGrid}
          />
        </View>

        {/* Popular Plants Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Populares</Text>
          </View>
          {POPULAR_PLANTS.map(plant => (
            <View key={plant.id} style={styles.popularCard}>
              <Text style={styles.popularIcon}>{plant.icon}</Text>
              <View style={styles.popularInfo}>
                <Text style={styles.popularName}>{plant.name}</Text>
                <Text style={styles.popularDescription}>{plant.description}</Text>
              </View>
              <TouchableOpacity
                style={styles.favoriteButton}
                activeOpacity={0.7}
              >
                <Text style={styles.favoriteIcon}>🤍</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...globalStyles.container,
  },
  scrollContent: {
    flex: 1,
    paddingBottom: 80,
  },
  banner: {
    backgroundColor: colors.yellowWarm,
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    borderRadius: 16,
    padding: spacing.lg,
    minHeight: 140,
    justifyContent: 'center',
  },
  bannerContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  bannerTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  bannerButton: {
    alignSelf: 'flex-start',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  bannerButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  section: {
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  categoryGrid: {
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  categoryCard: {
    width: '30%',
    aspectRatio: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    ...globalStyles.shadowSmall,
  },
  categoryIcon: {
    fontSize: 36,
    marginBottom: spacing.xs,
  },
  categoryLabel: {
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
  },
  popularCard: {
    backgroundColor: colors.whiteClear,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  popularIcon: {
    fontSize: 36,
    marginRight: spacing.md,
  },
  popularInfo: {
    flex: 1,
  },
  popularName: {
    ...typography.subtitle,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  popularDescription: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  favoriteButton: {
    padding: spacing.sm,
  },
  favoriteIcon: {
    fontSize: 20,
  },
});
