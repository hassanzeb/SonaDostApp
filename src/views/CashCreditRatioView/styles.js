import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';
import { vh, vw } from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 2,
    paddingTop: vh * 2,
    alignItems: 'center',
  },
  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingVertical: vh * 2,
  },
  box: {
    height: vh * 14,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    margin: vw,
    borderRadius: vw * 5,
    borderWidth: 1,
    borderColor: COLORS.borderColor,
  },
  smallBox: {
    width: vw * 44, 
  },
  fullWidthBox: {
    width: '95%', 
  },
  count: {
    fontSize: vh * 4,
  },
  label: {
    fontSize: vh * 1.6,
    textAlign: 'center',
  },
});

export default styles;
