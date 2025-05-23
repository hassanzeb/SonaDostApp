import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 2,
  },
  button: {
    marginVertical: vh * 2,
    backgroundColor: COLORS.buttonColor,
    width: '100%',
    borderRadius: vw * 3,
  },
  totalOrdersCount: {
    textAlign: 'left',
    marginVertical: vh,
    fontSize: vh * 2,
  },
  upIcon:{
    width: vw * 5.5,
    height: vh * 3,
    objectFit: 'contain'
  },
  row:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default styles;
