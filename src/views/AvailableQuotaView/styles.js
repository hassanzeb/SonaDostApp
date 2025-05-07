import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vw, vh} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: vw * 2.5,
    backgroundColor: COLORS.appBackground,
  },
  dealerName: {
    fontSize: vw * 4.5,
  },
  location: {
    fontSize: vw * 3.8,
  },
  quotaContainer: {
    flexDirection: 'row',
    marginVertical: vh,
    justifyContent: 'space-around',
  },
  chartBox: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
    margin: '2%',
    padding: '5%',
    borderRadius: vw * 3,
    width: vh * 19,
  },
  chartInside: {
    fontSize: vw * 3.5,
    position: 'absolute',
    bottom: '35%',
    width: '60%',
  },
  chartText: {
    fontSize: vw * 3.5,
  },
  card: {
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 3,
    paddingVertical: vw * 2,
    borderRadius: vw * 3,
    marginBottom: vh,
  },
  productName: {
    fontSize: vw * 4,
    marginVertical: vh,
    textAlign: 'left',
  },
  allocatedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  allocatedValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  allocatedValue: {
    fontSize: vh * 2.5,
  },
  allocatedUnit: {
    fontSize: vh * 1.5,
  },
  allocatedText: {
    fontSize: vw * 3.5,
    textAlign: 'left',
  },
  progressBarContainer: {
    height: vw * 1.5,
    backgroundColor: COLORS.barBalanced,
    borderRadius: vh * 0.5,
    overflow: 'hidden',
    marginTop: vw,
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.barConsumed,
    borderRadius: vh * 0.5,
  },
  percentageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: vw,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerContainer: {
    marginLeft: vw,
  },
  pieContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: vw * 3,
    marginVertical: vh,
    paddingVertical: vh * 2,
  },
  consumedContainer: {
    marginVertical: vh * 1.5,
    height: vh * 1.5,
    width: vw * 3,
    backgroundColor: COLORS.barConsumed,
  },
  spacedText: {
    marginLeft: vw * 2,
  },
});

export default styles;
