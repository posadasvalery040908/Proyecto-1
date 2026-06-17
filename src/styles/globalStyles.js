import { colors } from './colors';
import { spacing } from './spacing';

export const globalStyles = {
  container: {
    flex: 1,
    backgroundColor: colors.creamSoft,
  },
  containerWhite: {
    flex: 1,
    backgroundColor: colors.whiteClear,
  },
  paddingContainer: {
    padding: spacing.md,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shadowSmall: {
    shadowColor: colors.shadowLight,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 1,
    shadowRadius: 3,
    elevation: 3,
  },
  shadowMedium: {
    shadowColor: colors.shadowMedium,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 5,
  },
  borderRadius: {
    small: 8,
    medium: 12,
    large: 16,
    full: 999,
  },
};
