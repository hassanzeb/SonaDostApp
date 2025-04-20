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
  logo: {
    marginTop: vh * 5,
    height: vh * 10,
    width: vw * 25,
    resizeMode: 'contain',
  },
  sonaDostText: {
    textAlign: 'left',
    fontSize: vh * 3,
    marginTop: vh * 3,
  },
  description: {
    marginTop: vh * 2,
    textAlign: 'left',
    fontSize: vh * 1.8,
  },
});
export default styles;
