import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';
import { vh, vw } from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    padding: '4%',
  },
  accordion: {
    padding: vh * 2,
    marginBottom: vh * 2,
    borderRadius: vw * 6,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: vw * 4,
  },
  titleUrdu: {
    fontSize: vw * 3.5,
  },
  icon: {
    objectFit: 'contain',
    width: vw * 3.5,
  },
  detailsContainer: {
    marginTop: vh,
  },
  description: {
    fontSize: vw * 3.7,
    color: COLORS.descriptionColor,
    textAlign: 'left',
  },
});

export default styles;
