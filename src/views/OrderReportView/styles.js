import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  noteViewContainer: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  container: {
    flex: 1,
    paddingHorizontal: vw * 3,
    paddingTop: vh,
  },
  totalOrdersCount: {
    textAlign: 'left',
    marginVertical: vh,
    fontSize: vh * 2,
  },
  iconButton: {
    backgroundColor: COLORS.orange,
    width: '100%',
    height: vh * 6,
    borderRadius: vw * 3,
    marginBottom: vh,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  upIcon: {
    width: vw * 5.5,
    height: vh * 3,
    objectFit: 'contain',
  },
  topBottomRow: {
    gap: vw * 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default styles;
