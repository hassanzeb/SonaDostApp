import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: vh * 2,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 3,
  },
  inputContainer: {
    width: '100%',
    height: vh * 6,
    borderRadius: vw * 2,
    paddingHorizontal: vw * 2,
    color: COLORS.black,
    borderColor: COLORS.borderColor,
    backgroundColor: COLORS.white,
    borderWidth: 1,
  },
  labelText: {
    marginVertical: vh * 0.5,
    textAlign: 'left',
    fontSize: vw * 4,
  },
  button: {
    width: '100%',
    marginTop: vh * 4,
    backgroundColor: COLORS.approved,
    paddingVertical: vh * 0.5,
    borderRadius: vh * 1.5,
  },
  customButton: {
    backgroundColor: 'transparent',
  },
});
export default styles;
