import {StyleSheet} from 'react-native';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
    backgroundColor: COLORS.appBackground,
  },
  paddingView: {
    paddingVertical: vh * 2,
  },
  logo: {
    height: vh * 10,
    resizeMode: 'contain',
    width: vw * 22,
  },
  mainHeading: {
    fontSize: vh * 2.2,
    textAlign: 'left',
    marginTop: vh * 3,
  },
  lastUpdate: {
    marginTop: vh * 2,
    textAlign: 'left',
    fontSize: vh * 1.8,
  },
  label: {
    textAlign: 'left',
    marginTop: vh * 2,
    fontSize: vh * 1.9,
  },
});

export default styles;
