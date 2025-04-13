import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  subContainer: {
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 4,
  },
  button: {
    marginTop: vh * 4,
  },
});

export default styles;
