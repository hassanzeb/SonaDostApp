import {StyleSheet} from 'react-native';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
    backgroundColor: COLORS.appBackground,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: vw * 2,
    marginTop: vh * 2,
    marginBottom: vh * 2,
  },
  buttonLayout: {
    borderRadius: vh,
    width: vw * 30,
    height: vh * 4,
    borderWidth: 1,
    borderColor: COLORS.black + 22,
  },
  button: {
    borderRadius: vh,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: vh * 1.5,
  },
  search: {
    height: vh * 6,
    borderRadius: vh * 2,
    marginBottom: vh * 2,
  },
  footer: {
    flexDirection: 'row',
    borderStyle: 'dashed',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: vh * 2,
    marginTop: vh * 2,
    borderColor: COLORS.black + 66,
  },
  footerText: {
    width: '25%',
    textAlign: 'center',
    fontSize: vh * 1.5,
  },
});

export default styles;
