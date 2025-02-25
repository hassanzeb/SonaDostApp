import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {fonts} from '../../assets/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 3,
    paddingTop: vh * 2,
  },
  accordion: {
    padding: vh * 1.5,
    marginBottom: vh * 2,
    borderRadius: 20,
    width: '47%',
    height: vh * 15,
    borderColor: COLORS.borderColor + '88',
    borderWidth: 1,
  },
  tocuhableContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  count: {
    fontSize: vh * 4,
  },
  countContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'baseline',
  },
  unit: {
    fontSize: vh * 2,
    marginLeft: vw,
  },
  label: {
    fontSize: vh * 1.6,
  },
  description: {
    fontSize: vh * 1.3,
  },
  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingVertical: vh * 3,
  },
  barChartContainer: {
    backgroundColor: COLORS.white,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 3,
    borderRadius: vw * 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  yAxisStyle: {
    fontSize: vh * 1.4,
    fontFamily: fonts.DMSans.bold,
    left: vw,
    color: COLORS.black,
  },
  row2: {flexDirection: 'row', marginVertical: vh * 2, alignSelf: 'center'},
  simpleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circledView: {
    height: vw * 2,
    width: vw * 2,
    borderRadius: (vw * 2) / 2,
    backgroundColor: COLORS.barChartColor2,
  },
  label: {
    marginLeft: vw * 2,
  },
});

export default styles;
