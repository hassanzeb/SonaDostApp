import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  noteViewContainer: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  container: {
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 2,
  },
  button: {
    marginVertical: vh * 4,
    backgroundColor: COLORS.buttonColor,
    width: '100%',
    borderRadius: vw * 3,
  },
  totalOrdersCount: {
    textAlign: 'left',
    marginVertical: vh * 2,
    fontSize: vh * 2,
  },
  paddingBottom: {
    paddingBottom: vh * 12,
  },
  iconButton: {
    backgroundColor: COLORS.orange,
    width: '100%',
    height: vh * 6,
    borderRadius: vw * 3,
    marginBottom: vh,
  },
  row:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  upIcon:{
    width: vw * 5.5,
    height: vh * 3,
    objectFit: 'contain'
  },
});

export default styles;
