import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 3,
    paddingVertical: vh,
  },
  title: {
    fontSize: vh * 2,
    textAlign: 'left',
    padding: '2%',
  },
  search: {
    height: vh * 6.5,
    alignSelf: 'center',
  },
  searchContainer: {
    paddingHorizontal: vh,
  },
  topSideButton: {
    paddingHorizontal: vw * 3.5,
    paddingVertical: vh * 0.5,
  },
  titleStyle: {
    fontSize: vh * 1.7,
  },
  upIcon: {
    width: vw * 5.5,
    height: vh * 3,
    objectFit: 'contain',
  },
  row: {
    flexDirection: 'row',
    marginTop: vh,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  edgesRefactored: {
    paddingVertical: vh,
    paddingBottom: vh * 3,
    paddingHorizontal: vw,
  },
  urduTitle: {
    textAlign: 'left',
    fontSize: vw * 4.5,
  },
  simpleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topBottomRow: {
    gap: vw * 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default styles;
