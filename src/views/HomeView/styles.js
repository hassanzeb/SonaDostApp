import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 2,
  },
  paddingView: {
    paddingBottom: vh * 5,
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  topSpace: {
    marginTop: vh,
  },
  sonaDost: {
    width: vw * 18,
    height: vh * 6,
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
    width: vw * 12,
    height: vw * 12,
    borderRadius: (vw * 12) / 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: vw * 2,
    backgroundColor: COLORS.homeCircleView,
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
    fontSize: vh * 1.75,
    color: COLORS.white,
    textAlign: 'left',
  },
  contentContainerStyle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  sonaDostHeading: {
    fontSize: vh * 1.8,
  },
  circleIcon: {
    resizeMode: 'contain',
    height: vh * 3,
    width: vw * 10,
  },
  flexWrapStyle: {
    flexWrap: 'wrap',
  },
  cardContainer: {
    paddingVertical: vh,
    paddingHorizontal: vw * 2,
    borderRadius: vw * 3,
    width: '32%',
    marginLeft: '1%',
  },
  cardIcon: {
    height: vh * 5,
    width: vw * 10,
    resizeMode: 'contain',
  },
  cardName: {
    fontSize: vh * 1.8,
    textAlign: 'left',
    marginLeft: vw * 2,
    color: COLORS.white,
  },
  cardLabel: {
    height: vh * 5,
    textAlign: 'right',
    color: COLORS.white,
  },
  cardArrow: {
    height: vh * 3,
    width: vw * 4,

    marginVertical: vh * 0.3,
    resizeMode: 'contain',
  },
  buttonContainer: {
    width: '31%',
    marginLeft: '2%',
    borderRadius: vw * 2,
    justifyContent: 'center',
    height: vh * 5.5,
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  justifyFlexEnd: {
    width: '100%',
    justifyContent: 'space-between',
  },
  buttonNameStyle: {
    fontSize: vw * 2.5,
    marginLeft: vw * 1.5,
    color: COLORS.black,
  },
});

export default styles;
