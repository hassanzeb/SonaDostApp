import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
  },
  textScrollView: {
    paddingBottom: vh * 10,
  },
  mainContainer: {
    backgroundColor: COLORS.appBackground,
  },
});

export default styles;
