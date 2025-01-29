import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';
import { vh, } from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: '3%'
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: vh,
    padding: vh*1.5,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.lightGray,
    borderStyle: 'dashed',
  },
  totalText: {
    fontSize: vh*2,
  },
  heading:{
    fontSize: vh*2,
  },
});

export default styles;
