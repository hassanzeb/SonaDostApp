import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  noteViewContainer: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  container: {
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 2,
  },
  button: {
    marginVertical: vh * 4,
    backgroundColor: COLORS.buttonColor,
    width: '100%',
    borderRadius: vw * 3,
  },
  totalOrdersCount: {
    textAlign: 'left',
    marginVertical: vh,
    fontSize: vh * 2,
  },
  paddingBottom: {
    paddingBottom: vh * 10,
  },
});

export default styles;
