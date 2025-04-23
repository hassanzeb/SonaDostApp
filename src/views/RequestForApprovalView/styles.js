import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {Colors} from 'react-native/Libraries/NewAppScreen';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 2,
  },
  detailsContainer: {
    backgroundColor: COLORS.white,
    padding: vw * 4,
    borderRadius: vh * 3,
    marginBottom: vh * 2,
    borderWidth: 1,
    borderColor: COLORS.black + 22,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: vh * 0.5,
  },
  label: {
    color: Colors.black,
    fontSize: vw * 3.5,
  },
  linkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pendingIcon: {
    width: vw * 5,
    height: vw * 5,
    marginRight: vw,
  },
  remarksTitle: {
    fontSize: vh * 2,
    marginBottom: vh,
    paddingLeft: vw * 0.7,
    textAlign: 'left',
  },
  remarksInput: {
    backgroundColor: COLORS.white,
    color: COLORS.black,
    padding: vw * 4,
    textAlignVertical: 'top',
    borderRadius: vw * 6,
    borderWidth: 1,
    borderColor: COLORS.black + 22,
    height: vh * 10,
    fontSize: vw * 4,
    flexWrap: 'wrap',
  },
  buttonRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: vh * 2,
  },
  button: {
    width: '49%',
    marginTop: vh * 2,
    backgroundColor: COLORS.approved,
    paddingVertical: vh * 0.5,
    borderRadius: vh * 1.5,
  },
  customButton: {
    backgroundColor: 'transparent',
  },

  saveButton: {
    backgroundColor: COLORS.buttonColor,
    borderRadius: vh * 1.5,
  },
  buttonContainer: {
    paddingHorizontal: '7%',
    paddingBottom: '5%',
    height: 'auto',
  },
  paddingBottom: {
    paddingBottom: vh * 10,
  },
  spaceBetweenRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  editContainer: {
    height: vh * 3,
    width: vw * 10,
    marginBottom: vh,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editIcon: {
    height: '60%',
    width: '60%',
    resizeMode: 'contain',
  },
});

export default styles;
