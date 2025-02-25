import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.authBackgroundColor,
    paddingHorizontal: vw * 4,
    paddingTop: vw * 10,
  },
});

export default styles;
