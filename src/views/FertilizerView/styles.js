import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: vw * 2,
    backgroundColor: COLORS.appBackground,
  },
  paddingView: {
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 2,
  },
});
export default styles;
