import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.salesDashboardBg,
    paddingBottom: vh * 2,
    paddingTop: vh * 3,
    paddingHorizontal: vw * 3,
  },
  nameHeading: {
    fontSize: vh * 2,
    textAlign: 'left',
    marginVertical: vh,
  },
  subHeading: {
    fontSize: vh * 1.5,
    textAlign: 'left',
    paddingBottom: vh,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: vh * 1.5,
    padding: vh * 1.5,
    paddingHorizontal: vh * 2,
    marginBottom: vh * 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 5,
  },
  value: {
    fontSize: vh * 3.3,
    textAlign: 'left',
  },
  title: {
    fontSize: vh * 2,
    textAlign: 'left',
    paddingBottom: vw,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  percentage: {
    color: COLORS.rejected,
    textAlign: 'left',
    marginHorizontal: vw,
  },
  iconContainer: {
    backgroundColor: COLORS.iconsBg,
    borderRadius: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: vh,
  },
  icon: {
    width: vh * 3.3,
    height: vh * 3.3,
    objectFit: 'contain',
  },
  heading: {
    fontSize: vh * 2.5,
    textAlign: 'left',
    paddingVertical: vh,
  },
  chartContainer: {
    backgroundColor: COLORS.white,
    borderRadius: vh * 1.5,
    paddingHorizontal: vh,
    paddingVertical: vh * 2,
    marginBottom: vh * 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 5,
  },
  chartTitle: {
    fontSize: vh * 2,
    paddingBottom: vh,
    textAlign: 'left',
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: vh,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: vw * 2,
  },
  legendColor: {
    width: vh * 1.5,
    height: vh * 1.5,
    borderRadius: vw,
    marginRight: vw,
  },
  legendText: {
    fontSize: vh * 1.5,
  },
  pieContainer: {
    alignSelf: 'center',
  },
  drawerView: {
    height: vh * 3,
    width: vw * 10,
    resizeMode: 'contain',
  },
  drawerIcon: {
    tintColor: COLORS.black,
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  },
  alignOnRight: {
    width: '100%',
    justifyContent: 'space-between',
  },
});

export default styles;
