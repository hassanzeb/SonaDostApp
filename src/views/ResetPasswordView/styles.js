import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.authBackgroundColor,
    paddingHorizontal: vw * 4,
    paddingTop: vw * 10,
  },
  requirements: {marginBottom: vw * 2},
  textContainer: {
    flexDirection: 'row',
    gap: vw * 2,
    marginBottom: vh * 1,
  },
  dot: {fontSize: vw * 3.5},
  text: {
    flex: 1,
    textAlign: 'left',
    fontSize: vw * 3.5,
    flexWrap: 'wrap',
  },
});

export default styles;
