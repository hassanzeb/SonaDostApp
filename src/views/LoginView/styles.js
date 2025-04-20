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
  subContainer: {flex: 1, marginBottom: vh * 2},
  biometricContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: vh * 6,
    marginTop: vh * 2,
    gap: vw * 3,
  },
  divider: {
    borderRightWidth: 1,
    borderRightColor: COLORS.black + 22,
    height: '100%',
  },
  biometricButton: {
    height: vh * 4,
    width: vw * 10,
  },
  biometricText: {fontSize: vw * 4},
  biometricIcon: {height: vh * 4, width: vw * 10, resizeMode: 'contain'},

  textContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  text: {fontSize: vw * 4},
  textButton: {fontSize: vw * 4, color: COLORS.orange},
  forgotPasswordContainer: {alignSelf: 'flex-end'},
  forgotPassword: {fontSize: vw * 3.5},
});

export default styles;
