import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { typography } from '../styles/typography';

export const PlantCard = ({ plant, onPress, isFavorite, onFavoritePress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.cardContent}>
        <View style={styles.textContainer}>
          <Text style={styles.nombreComun}>{plant.nombreComun}</Text>
          <Text style={styles.nombreCientifico}>{plant.nombreCientifico}</Text>
          <Text style={styles.nombreMazahua}>{plant.nombreMazahua}</Text>
        </View>
        <TouchableOpacity
          style={styles.arrowButton}
          onPress={(e) => {
            e.stopPropagation();
            onPress();
          }}
        >
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.whiteClear,
    borderRadius: 12,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
  },
  cardContent: {
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  nombreComun: {
    ...typography.subtitle,
    color: colors.textPrimary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  nombreCientifico: {
    ...typography.caption,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: spacing.xs,
  },
  nombreMazahua: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  arrowButton: {
    paddingLeft: spacing.md,
  },
  arrow: {
    fontSize: 24,
    color: colors.greenNatural,
    fontWeight: '600',
  },
});
