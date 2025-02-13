import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  headerContainer: {
    height: 100,
    width: '100%',
  },
  homeHeader: {
    paddingVertical: vh * 2,
  },
  listContainer: {
    width: '100%',
    marginTop: vh * 2,
  },
  headerContainer: {
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 3,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  simpleRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  topSpace: {
    marginTop: vh * 2,
  },
  ffcLogo: {
    width: vw * 18,
    height: vh * 3,
    resizeMode: 'contain',
  },
  drawerIconContainer: {
    height: vh * 3,
    width: vw * 12,
  },
  drawerIcon: {
    height: '100%',
    width: '100%',
    alignSelf: 'flex-end',
    resizeMode: 'contain',
  },
  circleView: {
    width: vw * 15,
    height: vw * 15,
    borderRadius: (vw * 15) / 2,
    borderWidth: 3.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: COLORS.white,
  },
  innerCircleView: {
    width: vw * 11.5,
    height: vw * 11.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (vw * 11.5) / 2,
    backgroundColor: COLORS.buttonColor,
  },
  shortName: {
    fontSize: vh * 2.2,
    color: COLORS.white,
  },
  welcome: {
    textAlign: 'left',
    color: COLORS.white,
    fontSize: vh * 1.7,
    marginLeft: vw * 2,
  },
  dealerName: {
    textAlign: 'left',
    color: COLORS.white,
    fontSize: vh * 2,
    marginTop: vh * 0.5,
    marginLeft: vw * 2,
  },
  balanceHead: {
    marginLeft: vw * 2,
    color: COLORS.white,
    fontSize: vh * 2,
  },
  dropDownArrow: {
    marginTop: vh * 0.3,
    marginLeft: vw * 3,
    height: vh * 2.5,
    width: vw * 3,
    resizeMode: 'contain',
  },
  balanceAmount: {
    marginTop: vh,
    marginLeft: vw,
    fontSize: vh * 4,
    color: COLORS.white,
    textAlign: 'left',
  },
  contentContainerStyle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;
