import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: '3%',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: vh,
    padding: vh * 1.5,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.borderColor,
    borderStyle: 'dashed',
  },
  totalText: {
    fontSize: vh * 2,
  },
  legendlabel: {
    height: vh * 4,
    width: vw * 4,
    blackColor: COLORS.black,
  },
  legendData: {
    gap: vw * 2,
    flexDirection: 'row',
  },
  pieChart: {
    borderWidth: 2,
    borderRadius: vh,
    alignItems: 'center',
    borderColor: COLORS.black + 22,
    marginBottom: vh * 2,
    padding: vw * 2,
    backgroundColor: COLORS.white,
  },
  chartLabel: {
    width: '100%',
    fontSize: vw * 6,
    textAlign: 'left',
  },
  divider: {
    width: '100%',
    borderBottomWidth: 1,
    borderColor: COLORS.black + 22,
    marginVertical: vh * 1,
  },
});

export default styles;
