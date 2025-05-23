import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {Colors} from 'react-native/Libraries/NewAppScreen';

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 2.5,
  },

  activeTabContainer: {
    backgroundColor: COLORS.yellow,
    paddingHorizontal: vw * 2,
    paddingVertical: vh,
    width: '50%',
    fontSize: vh * 2.5,
  },
  inActiveTabContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 2,
    paddingVertical: vh * 1,
    width: '50%',
    fontSize: vh * 2.5,
  },
  tabText: {fontSize: vh * 2.5},
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerContainer: {
    paddingVertical: vh * 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  englishHeader: {
    textAlign: 'left',
    fontSize: vw * 5,
    width: '60%',
  },
  urduHeader: {
    textAlign: 'right',
    fontSize: vw * 5,
    width: '40%',
  },
  seperator: {
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 3,
  },
  taxObligationContainer: {
    marginTop: vh,
    gap: vh * 2.5,
    paddingBottom: vh * 4,
  },
  taxHeading: {
    fontSize: vh * 2,
    textAlign: 'left',
  },
  tax: {
    fontSize: vh * 1.75,
    textAlign: 'left',
    alignSelf:'flex-start'
  },
  taxContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: vw * 1,
    paddingHorizontal: vw * 2,
  },
});

export default styles;
