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
  subContainer: {flex: 1},
  textContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  text: {fontSize: vw * 4},
  textButton: {fontSize: vw * 4, color: COLORS.orange},
  bottomSpace: {
    marginBottom: vh * 3,
  },
});

export default styles;
