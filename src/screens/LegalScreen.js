import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { colors } from '../styles/colors';
import { spacing } from '../styles/spacing';
import { typography } from '../styles/typography';
import { globalStyles } from '../styles/globalStyles';
import { Header } from '../components/Header';

export const LegalScreen = ({ navigation }) => {
  const handleMenuPress = () => {
    navigation.openDrawer();
  };

  return (
    <View style={styles.container}>
      <Header
        title="Información Legal"
        onMenuPress={handleMenuPress}
        showMenu={true}
      />

      <ScrollView
        style={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Términos y Condiciones */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Términos y Condiciones</Text>
            <Text style={styles.sectionContent}>
              La aplicación Herbolaria Mazahua se proporciona tal cual. El contenido informativo
              sobre plantas medicinales es de naturaleza educativa.
              {'\n\n'}
              Se recomienda consultar a profesionales de la salud antes de utilizar cualquier
              remedio medicinal.
            </Text>
          </View>

          {/* Derechos de Autor */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Derechos de Autor</Text>
            <Text style={styles.sectionContent}>
              © 2026 Herbolaria Mazahua. Todos los derechos reservados.
              {'\n\n'}
              Este contenido contiene información de la sabiduría tradicional mazahua y está
              protegido por derechos de autor internacionales.
            </Text>
          </View>

          {/* Avisos Legales */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Avisos Legales</Text>
            <Text style={styles.sectionContent}>
              • La información proporcionada no reemplaza la consulta médica profesional.
              {'\n\n'}
              • Las plantas medicinales pueden tener contraindicaciones.
              {'\n\n'}
              • Consulte a un especialista antes de consumir cualquier remedio.
              {'\n\n'}
              • La aplicación no se responsabiliza por un uso indebido de la información.
            </Text>
          </View>

          <View style={styles.spacer} />
        </View>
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
  content: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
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
    lineHeight: 24,
  },
  spacer: {
    height: spacing.xl,
  },
});
