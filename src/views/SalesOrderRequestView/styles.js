import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 2,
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
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: vh,
  },
  button: {
    paddingVertical: vh,
    paddingHorizontal: vw,
    borderRadius: vw * 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderColor: COLORS.borderColor,
    borderWidth: 1,
  },
  gradientButton: {
    paddingVertical: vh,
    paddingHorizontal: vw,
    borderRadius: vw * 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: vw * 3.3,
  },
  activeText: {
    fontSize: vw * 3.3,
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
  upIcon: {
    width: vw * 5.5,
    height: vh * 3,
    objectFit: 'contain',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusButton: {
    width: '24%',
  },
  smallCircleIcon: {
    width: '70%',
    height: '70%',
    tintColor: COLORS.white,
  },
  refractoredList: {
    paddingHorizontal: vw,
  },
  topBottomRow: {
    gap: vw * 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default styles;
