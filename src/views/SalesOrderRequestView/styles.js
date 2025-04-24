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
  search: {
    height: vh * 6.5,
    alignSelf: 'center',
  },
  searchContainer: {
    paddingHorizontal: vh,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: vh,
  },
  button: {
    paddingVertical: vh,
    paddingHorizontal: vw * 4,
    borderRadius: vw * 2,
    backgroundColor: COLORS.white,
    borderColor: COLORS.borderColor,
    borderWidth: 1,
  },
  gradientButton: {
    paddingVertical: vh,
    paddingHorizontal: vw * 4,
    borderRadius: vw * 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: vw * 4,
  },
  activeText: {
    fontSize: vw * 4,
    color: COLORS.white,
  },
  totalCount: {
    textAlign: 'left',
    fontSize: vw * 4,
    marginVertical: vh,
  },
  lastRow: {
    color: COLORS.rejected,
  },
  tintColor: {
    tintColor: COLORS.rejected,
  },
});

export default styles;
