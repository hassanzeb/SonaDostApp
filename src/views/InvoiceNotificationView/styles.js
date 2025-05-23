import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';
import { vh, vw } from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    padding: '2%',
  },
  upIcon:{
    width: vw * 5.5,
    height: vh * 3,
    objectFit: 'contain'
  },
  upButton:{
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: vh,
  }
});

export default styles;
