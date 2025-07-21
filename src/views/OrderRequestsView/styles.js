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
  search: {
    height: vh * 6.5,
    alignSelf: 'center',
  },
  bold: {
    fontFamily: fonts.DMSans.bold,
  },

  topBottomRow: {
    marginVertical: vh,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  simpleRow: {
    gap: vw * 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  upIcon: {
    width: vw * 5.5,
    height: vh * 3,
    objectFit: 'contain',
  },
  count: {
    fontSize: vw * 4,
  },
});

export default styles;
