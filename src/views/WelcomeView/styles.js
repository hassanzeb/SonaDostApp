import {StyleSheet} from 'react-native';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';

const styles = StyleSheet.create({
  imageContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    marginTop: vh * 4,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ffcLogo: {
    height: vh * 6,
    width: vw * 30,
    resizeMode: 'contain',
  },
  sonaLogo: {
    width: vw * 13,
    height: vh * 6,
    resizeMode: 'contain',
  },
  ffcHeading: {
    textAlign: 'left',
    color: COLORS.white,
    fontSize: vh * 1.8,
    marginTop: vh * 2,
  },
  sonaDostHeading: {
    textAlign: 'left',
    marginTop: vh,
    fontSize: vh * 3,
    color: COLORS.white,
  },
  version: {
    textAlign: 'left',
    marginTop: vh,
    fontSize: vh * 1.5,
    color: COLORS.white,
  },
  notSuccessfulText: {
    marginTop: vh * 2,
    alignSelf: 'center',
    lineHeight: vh * 2.5,
    fontSize: vh * 1.75,
    color: COLORS.white,
  },
  notSuccessfulTextUrudu: {
    marginTop: vh * 2,
    alignSelf: 'center',
    fontSize: vh * 1.9,
    color: COLORS.white,
  },
  uuid: {
    marginTop: vh,
    fontSize: vh * 1.7,
    color: COLORS.white,
  },
  inputContainer: {
    width: '85%',
    marginTop: vh * 2,
    alignSelf: 'center',
  },
  buttonContainer: {
    marginTop: vh * 2,
  },
});

export default styles;
