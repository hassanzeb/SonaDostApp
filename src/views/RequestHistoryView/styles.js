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

  button: {
    marginVertical: vh * 4,
    backgroundColor: COLORS.buttonColor,
    width: '100%',
    borderRadius: vw * 3,
  },
  totalOrdersCount: {
    textAlign: 'left',
    marginVertical: vh * 2,
    fontSize: vh * 2,
  },
  paddingBottom: {
    paddingBottom: vh * 12,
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
});

export default styles;
