import {StyleSheet} from 'react-native';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: vh * 2,
    paddingBottom: vh * 7,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 3,
  },
  row: {
    marginTop: vh,
    marginBottom: vh * 2,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  dealerInfo: {
    fontSize: vh * 2.2,
    textAlign: 'left',
    marginTop: vh,
  },
  dateTime: {
    textAlign: 'left',
    marginTop: vh * 0.5,
    fontSize: vh * 1.8,
  },
  disclaimer: {
    fontSize: vh * 1.8,
  },
  subjectText: {
    fontSize: vh * 1.6,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: vh,
    padding: vh,
    borderBottomWidth: 1,
    borderColor: COLORS.borderColor,
    borderStyle: 'dashed',
  },
  simpleSpaceBetween: {
    width: '100%',
    marginTop: vh * 2,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  amount: {
    fontSize: vh * 1.6,
  },
  amountBold: {
    fontSize: vh * 1.8,
  },
});
export default styles;
