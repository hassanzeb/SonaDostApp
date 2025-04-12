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
    backgroundColor: COLORS.approved,
    flex: 1,
    marginRight: vw * 2,
    borderRadius: vh * 1.5,
  },
  customButton: {
    backgroundColor: null,
    marginRight: vw * 2,
    borderRadius: vh * 1.5,
    marginTop: null,
    marginBottom: null,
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
  screen: {
    backgroundColor: COLORS.white,
  },
});

export default styles;
