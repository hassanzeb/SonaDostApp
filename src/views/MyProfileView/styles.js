import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  noteContainer: {
    justifyContent: 'center',
  },
  paddingView: {
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 3,
  },
});
export default styles;
