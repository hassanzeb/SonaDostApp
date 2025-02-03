import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 2.5,
  },
  containerPadding: {
    paddingHorizontal: vw * 1.5,
  },
});

export default styles;
