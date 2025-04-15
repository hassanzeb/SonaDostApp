import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {fonts} from '../../assets/fonts';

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
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: vh * 2,
  },
  label: {fontSize: vw * 4, color: COLORS.black + 88},
  timer: {fontSize: vw * 4, color: COLORS.black + 77},
  resendButton: {
    marginTop: vh * 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resend: {fontSize: vw * 4, color: COLORS.black},
  digitTextStyle: {
    fontFamily: fonts.DMSans.regular,
    color: COLORS.black,
  },
  space: {},

  digitStyle: {
    backgroundColor: 'transparent',
    marginHorizontal: 0,
    padding: 0,
  },
});
export default styles;
