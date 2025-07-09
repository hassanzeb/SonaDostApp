import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 3,
    paddingVertical: vh,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
  },
  warppedRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: vh * 2,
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
    fontSize: vw * 3.4,
    marginLeft: vw * 2,
  },
  iconContainer: {
    width: vw * 6,
    justifyContent: 'flex-end',
    height: vh * 3,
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
  productContainer: {
    marginTop: vh * 2,
  },
  productView: {
    paddingHorizontal: vw * 2,
    paddingVertical: vh * 2,
    backgroundColor: COLORS.rejected,
  },
  next: {
    borderRadius: vw * 4,
  },
  nextButton: {
    borderRadius: vw * 2,
    backgroundColor: COLORS.grey,
    paddingVertical: vh,
    marginRight: vw * 3,
    marginTop: vh * 1.5,
    paddingHorizontal: vw * 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextText: {
    color: COLORS.black,
  },
  closeContainer: {
    height: vw * 5,
    width: vw * 5,
    borderRadius: (vw * 5) / 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.rejected,
    position: 'absolute',
    top: -vh * 1,
    right: -vw * 3,
  },
  closeIcon: {
    tintColor: COLORS.white,
    height: vh * 3,
    width: vw * 3,
    resizeMode: 'contain',
  },
  button: {
    height: vh * 5,
    marginTop: vh * 5,
    borderRadius: vw * 3,
  },
});

export default styles;
