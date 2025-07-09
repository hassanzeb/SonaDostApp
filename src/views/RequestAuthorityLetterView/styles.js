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
    marginVertical: vh * 1.5,
    textAlign: 'left',
    fontSize: vw * 3.3,
    color: COLORS.textColorLight,
  },
  detailsContainer: {
    marginTop: vh * 2,
  },
  next: {
    borderRadius: vw * 3,
    width: '100%',
    marginTop: vh * 4,
  },
  nextButton: {
    paddingVertical: vh * 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  nextText: {
    fontSize: vh * 2,
    color: COLORS.white,
  },
});

export default styles;
