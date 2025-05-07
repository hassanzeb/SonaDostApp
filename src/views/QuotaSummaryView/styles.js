import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: vh,
    marginBottom: vw,
  },
  valuePicker: {
    width: '45%',
  },
  selectedProduct: {
    marginVertical: vh,
    textAlign: 'left',
    fontSize: vw * 4,
  },
  search: {
    height: vh * 6.5,
    alignSelf: 'center',
  },
});
export default styles;
