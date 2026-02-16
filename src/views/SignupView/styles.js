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
  divider: {
    borderBottomWidth: 1,
    height: 1,
    borderColor: COLORS.black + 22,
    marginVertical: vh * 2,
  },
  deviceIdContainer: {
    width: '100%',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    gap: vh,
  },
  label: {fontSize: vw * 3.5},
  deviceId: {
    borderWidth: 1,
    borderRadius: vw * 2,
    borderColor: COLORS.black + 22,
    width: '100%',
    height: vh * 7,
    padding: vw * 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
  },
  deviceIdValue: {
    textAlign: 'left',
    fontSize: vw * 4,
    width: '60%',
  },
  copyButtonGradient: {
    borderRadius: vw * 4,
    height: '100%',
    width: vw * 22,
  },
  copyButton: {
    height: '100%',
    justifyContent: 'space-around',
    alignItems: 'center',
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: vw * 1.5,
  },
  copyImage: {width: vw * 6, height: vw * 6, resizeMode: 'contain'},
  copyText: {color: 'white', fontSize: vw * 3},
  paadingView: {
    paddingBottom: vh * 4,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: vh,
  },
  circleView: {
    height: vw * 5.5,
    alignItems: 'center',
    justifyContent: 'center',
    width: vw * 5.5,
    borderRadius: (vw * 5.5) / 2,
  },
  iconStyle: {
    tintColor: COLORS.white,
    height: '50%',
    resizeMode: 'contain',
    width: '50%',
  },
  deviceRegistrationText: {
    fontSize: vw * 3.5,
    width: '85%',
    textAlign: 'left',
    marginLeft: vw * 1.4,
  },
});

export default styles;
