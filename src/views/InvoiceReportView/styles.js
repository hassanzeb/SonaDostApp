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
  totalCount: {
    textAlign: 'left',
    marginTop: vh,
    marginBottom: vh * 3,
    fontSize: vh * 2,
  },
  iconButtonContainer: {
    borderRadius: 15,
    width: '100%',
    marginBottom: 20,
  },
});

export default styles;
