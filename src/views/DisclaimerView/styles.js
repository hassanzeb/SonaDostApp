import {StyleSheet} from 'react-native';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';

const styles = StyleSheet.create({
  imageContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    marginTop: vh * 4,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dislaimerView: {
    width: '100%',
    height: vh * 40,
    paddingHorizontal: vw * 3,
    backgroundColor: COLORS.white,
    borderRadius: vw * 4,
    marginTop: vh * 2,
  },
  buttonContainer: {
    width: '100%',
    marginTop: vh * 2,
  },
  dislaimerText: {
    fontSize: vh * 1.65,
    textAlign: 'left',
  },
  padding: {
    paddingVertical: vh * 2,
  },
  boldText: {
    textAlign: 'left',
    marginTop: vh * 2,
    fontSize: vh * 1.8,
  },
});

export default styles;
