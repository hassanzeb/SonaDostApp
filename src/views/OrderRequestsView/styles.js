import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {fonts} from '../../assets/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 3,
  },
  titleStyle: {
    fontFamily: fonts.DMSans.semibold,
  },
});

export default styles;
