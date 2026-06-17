import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
  Image,
} from 'react-native';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { typography } from '../styles/typography';
import { globalStyles } from '../styles/globalStyles';
import { Header } from '../components/Header';
import { PlantCard } from '../components/PlantCard';
import { AppContext } from '../context/AppContext';
import plantsData from '../data/plants.json';

export const PlantsScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { isFavorite, addFavorite, removeFavorite } = useContext(AppContext);

  const handleMenuPress = () => {
    navigation.openDrawer();
  };

  const filteredPlants = plantsData
    .filter(plant =>
      plant.nombreComun.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => a.nombreComun.localeCompare(b.nombreComun));

  const handlePlantPress = (plant) => {
    setSelectedPlant(plant);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedPlant(null);
  };

  const handleToggleFavorite = () => {
    if (selectedPlant) {
      if (isFavorite(selectedPlant.id)) {
        removeFavorite(selectedPlant.id);
      } else {
        addFavorite(selectedPlant.id);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Header
        title="Plantas"
        onMenuPress={handleMenuPress}
        showMenu={true}
      />

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar planta..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <Text style={styles.searchIcon}>🔍</Text>
      </View>

      <FlatList
        data={filteredPlants}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <PlantCard
            plant={item}
            onPress={() => handlePlantPress(item)}
            isFavorite={isFavorite(item.id)}
          />
        )}
        scrollEnabled={true}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Plant Detail Modal */}
      <Modal
        visible={showModal}
        animationType="slide"
        onRequestClose={handleCloseModal}
        statusBarTranslucent
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              onPress={handleCloseModal}
              style={styles.closeButton}
            >
              <Text style={styles.closeIcon}>←</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Detalle de planta</Text>
            <TouchableOpacity
              onPress={handleToggleFavorite}
              style={styles.favoriteButton}
            >
              <Text style={styles.favoriteIcon}>
                {selectedPlant && isFavorite(selectedPlant.id) ? '❤️' : '🤍'}
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.modalContent}
            showsVerticalScrollIndicator={false}
          >
            {selectedPlant && (
              <>
                {/* Image and Names Section */}
                <View style={styles.imageNameSection}>
                  <View style={styles.imageContainer}>
                    <Image
                      source={{ uri: selectedPlant.imagen }}
                      style={styles.plantImage}
                    />
                  </View>
                  <View style={styles.namesContainer}>
                    <Text style={styles.nombreComun}>{selectedPlant.nombreComun}</Text>
                    <Text style={styles.nombreCientifico}>
                      {selectedPlant.nombreCientifico}
                    </Text>
                    <Text style={styles.nombreMazahua}>
                      {selectedPlant.nombreMazahua}
                    </Text>
                  </View>
                </View>

                {/* Beneficios */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Beneficios</Text>
                  <Text style={styles.sectionContent}>{selectedPlant.descripcion}</Text>
                </View>

                {/* Usos Recomendados */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Usos recomendados</Text>
                  <View style={styles.usosContainer}>
                    {selectedPlant.usoMedicinal.split(',').map((uso, index) => (
                      <View key={index} style={styles.usoBadge}>
                        <Text style={styles.usoBadgeText}>{uso.trim()}</Text>
                      </View>
                    ))}
                  </View>
                </View>

                {/* Origen */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Origen</Text>
                  <Text style={styles.sectionContent}>{selectedPlant.origen}</Text>
                </View>

                {/* Importancia Cultural */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Importancia Cultural</Text>
                  <Text style={styles.sectionContent}>
                    {selectedPlant.importanciaCultural}
                  </Text>
                </View>

                {/* Composición Poética */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Composición Poética</Text>
                  <Text style={styles.poeticContent}>
                    "{selectedPlant.composicionPoetica}"
                  </Text>
                </View>

                {/* Add to Favorites Button */}
                <TouchableOpacity
                  style={styles.addFavoriteButton}
                  onPress={handleToggleFavorite}
                  activeOpacity={0.8}
                >
                  <Text style={styles.addFavoriteButtonText}>
                    {selectedPlant && isFavorite(selectedPlant.id)
                      ? '❤️ En favoritos'
                      : '💚 Agregar a favoritos'}
                  </Text>
                </TouchableOpacity>

                <View style={styles.spacer} />
              </>
            )}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...globalStyles.container,
    paddingBottom: 80,
  },
  searchContainer: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.md,
    position: 'relative',
  },
  searchInput: {
    backgroundColor: colors.whiteClear,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 14,
    borderWidth: 1,
    borderColor: colors.borderLight,
    paddingRight: 40,
  },
  searchIcon: {
    position: 'absolute',
    right: 12,
    top: 12,
    fontSize: 18,
  },
  listContent: {
    paddingBottom: spacing.md,
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: colors.whiteClear,
    paddingTop: spacing.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  closeButton: {
    padding: spacing.sm,
  },
  closeIcon: {
    fontSize: 24,
    color: colors.greenNatural,
    fontWeight: '600',
  },
  modalTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  favoriteButton: {
    padding: spacing.sm,
  },
  favoriteIcon: {
    fontSize: 24,
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  imageNameSection: {
    flexDirection: 'row',
    marginVertical: spacing.lg,
    alignItems: 'flex-start',
  },
  imageContainer: {
    width: '40%',
    aspectRatio: 1,
    backgroundColor: colors.creamSoft,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: spacing.lg,
  },
  plantImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  namesContainer: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  nombreComun: {
    ...typography.h3,
    color: colors.greenNatural,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  nombreCientifico: {
    ...typography.body,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: spacing.xs,
  },
  nombreMazahua: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  section: {
    marginVertical: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.greenNatural,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  sectionContent: {
    ...typography.body,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  usosContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  usoBadge: {
    backgroundColor: `${colors.greenNatural}15`,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.greenNatural,
  },
  usoBadgeText: {
    ...typography.caption,
    color: colors.greenNatural,
    fontWeight: '600',
  },
  poeticContent: {
    ...typography.body,
    color: colors.textPrimary,
    fontStyle: 'italic',
    lineHeight: 22,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.creamSoft,
    borderRadius: 12,
  },
  addFavoriteButton: {
    backgroundColor: colors.greenNatural,
    borderRadius: 12,
    paddingVertical: spacing.md,
    marginVertical: spacing.lg,
    alignItems: 'center',
    ...globalStyles.shadowSmall,
  },
  addFavoriteButtonText: {
    ...typography.subtitle,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  spacer: {
    height: spacing.xl,
  },
});
