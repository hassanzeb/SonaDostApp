import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 3,
    paddingVertical: vh,
    paddingBottom: vh * 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
  },
  datePicker: {
    width: '47%',
  },
  downloadViewContainer: {
    width: '100%',
    paddingVertical: vh,
    backgroundColor: COLORS.white,
    marginTop: vh * 3,
    borderWidth: 1,
    borderColor: COLORS.black + '22',
    borderRadius: vw,
    paddingHorizontal: vw * 2,
  },
  simpleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pdfIcon: {
    width: vw * 10,
    height: vh * 4,
    resizeMode: 'contain',
  },
  fileName: {
    width: '80%',
    textAlign: 'left',
    fontSize: vw * 3.2,
    marginLeft: vw * 2,
  },
  iconContainer: {
    width: vw * 6,
    justifyContent: 'flex-end',
    height: vh * 3,
    marginLeft: vw * 2,
  },
  icon: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  actionText: {
    fontSize: vw * 3.3,
    marginLeft: vw * 2,
  },
  spacedContainer: {
    marginTop: vh,
  },
  yearContainer: {
    marginTop: vh * 2,
  },
  paddingBottom: {
    paddingBottom: vh * 4,
  },
  button: {
    height: vh * 5,
    marginTop: vh * 5,
    borderRadius: vw * 3,
  },
});

export default styles;
