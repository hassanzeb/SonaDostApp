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
  listContainer: {
    width: '100%',
    marginTop: vh * 2,
    paddingHorizontal: vw * 4,
  },
});

export default styles;
