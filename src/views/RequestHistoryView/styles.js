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
  totalOrdersCount: {
    textAlign: 'left',
    marginVertical: vh * 2,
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
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  datePicker: {
    width: '42%',
  },
  search: {
    height: vh * 6.5,
    alignSelf: 'center',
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
