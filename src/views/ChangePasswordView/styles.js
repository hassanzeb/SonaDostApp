import {StyleSheet} from 'react-native';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: vh * 3,
    paddingHorizontal: vw * 3,
  },
  button: {
    height: vh * 6,
    borderRadius: vw * 3,
    width: '100%',
  },
  textContainer: {
    flexDirection: 'row',
    gap: vw * 2,
    marginBottom: vh * 1,
  },
  dot: {
    fontSize: vw * 3.5,
  },
  text: {
    flex: 1,
    textAlign: 'left',
    fontSize: vw * 3.5,
    flexWrap: 'wrap',
  },
});

export default styles;
