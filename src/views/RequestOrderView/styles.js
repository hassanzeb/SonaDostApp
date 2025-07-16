import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 4,
  },
  textScrollView: {
    paddingBottom: vh * 10,
  },
  mainContainer: {
    backgroundColor: COLORS.appBackground,
  },
  note: {
    color: COLORS.rejected,
    textAlign: 'left',
    marginTop: vh * 2,
    fontSize: vw * 3.7,
  },
});

export default styles;
