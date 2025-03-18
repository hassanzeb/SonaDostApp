import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: vh * 2,
    padding: vh * 2,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.borderColor,
    borderStyle: 'dashed',
  },
  total: {
    fontSize: vh * 1.7,
  },
  urduText: {
    marginTop: vh * 2,
    fontSize: vh * 1.6,
    width: '70%',
    alignSelf: 'center',
  },
});

export default styles;
