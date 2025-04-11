import {StyleSheet} from 'react-native';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  noteView: {
    paddingVertical: vh * 2.5,
    paddingHorizontal: vw * 3,
    backgroundColor: COLORS.white,
  },
  fundTransferText: {
    textAlign: 'left',
    fontSize: vh * 1.7,
  },
  Descontainer: {
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
  },
  buttonContainer: {
    width: '100%',
    borderRadius: vh,
  },
});

export default styles;
