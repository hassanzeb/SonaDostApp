import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  noteContainer: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  container: {
    flex: 1,
    paddingHorizontal: vw * 2.5,
  },
  containerPadding: {
    paddingHorizontal: vw * 1.5,
    paddingVertical: vh * 3,
  },
  textStyle: {
    height: vh * 7.5,
  },
});

export default styles;
