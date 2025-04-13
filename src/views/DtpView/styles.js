import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 2,
  },
  button: {
    marginVertical: vh * 4,
    backgroundColor: COLORS.buttonColor,
    width: '100%',
    borderRadius: vw * 3,
  },
  iconButton: {
    width: '100%',
    marginTop: vh * 4,
    height: vh * 6,
    borderRadius: vw * 3,
  },
});

export default styles;
