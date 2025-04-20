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
  title: {
    fontSize: vh * 2,
    textAlign: 'left',
    padding: '2.5%',
  },
  search: {
    height: vh * 6.5,
    alignSelf: 'center',
  },
  searchContainer: {
    paddingHorizontal: vh,
  },
  topSideButton: {
    paddingHorizontal: vw * 3.5,
    paddingVertical: vh * 0.5,
  },
  titleStyle: {
    fontSize: vh * 1.7,
  },
});

export default styles;
