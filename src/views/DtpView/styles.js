import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 3,
    paddingVertical: vh,
  },
  upIcon: {
    width: vw * 5.5,
    height: vh * 3,
    objectFit: 'contain',
  },
  upButton: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: vh,
  },
  topBottomRow: {
    gap: vw * 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  simpleRow: {
    flexDirection: 'row',
    marginVertical: vh,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalOrdersCount: {
    fontSize: vw * 4.5,
  },
});

export default styles;
