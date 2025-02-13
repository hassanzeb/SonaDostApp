import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import { vh, vw } from '../../theme/dimenstion';
import { Colors } from 'react-native/Libraries/NewAppScreen';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  accordion: {
    padding: vh * 1.5,
    marginBottom: vh * 2,
    borderRadius: 20,
    width: '47%',
    height: vh * 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: COLORS.borderColor,
    borderWidth: 1,
  },
  count: {
    fontSize: vh * 4,
  },
  countContainer: {
    flexDirection: 'row',
    alignItems: 'baseline', 
  },
  unit: {
    fontSize: vh * 2,
  },
  label: {
    fontSize: vh * 1.6,
  },
  description: {
    fontSize: vh * 1.3,
  },
  cardContainer:{
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: '3%',
    paddingTop: vh * 3,
  }
});

export default styles;
