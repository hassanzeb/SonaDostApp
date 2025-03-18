import {StyleSheet} from 'react-native';
import {fonts} from '../../assets/fonts';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.authBackgroundColor,
    paddingHorizontal: vw * 4,
    paddingTop: vw * 10,
  },
  focusedInputStyle: {
    borderColor: COLORS.black,
  },
  otpContainer: {
    marginBottom: vh * 4,
    width: '100%',
  },
  pinCodeContainer: {
    width: '20%',
    height: vh * 8,
    borderRadius: vw * 4,
    backgroundColor: COLORS.white,
  },
  pinCodeText: {
    color: COLORS.black,
  },
  counter: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: vh * 2,
    gap: vw * 2,
    marginBottom: vh,
  },
  label: {fontSize: vw * 4, color: COLORS.black + 88},
  timer: {fontSize: vw * 4, color: COLORS.black + 77},
  resendButton: {justifyContent: 'center', alignItems: 'center'},
  resend: {fontSize: vw * 4, color: COLORS.black},
});
export default styles;
