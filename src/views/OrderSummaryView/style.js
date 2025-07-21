import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingTop: vw * 4,
    paddingHorizontal: vw * 4,
  },
  header: {
    textAlign: 'left',
    fontSize: vw * 4.5,
    marginVertical: vh * 1.5,
  },
  accordion: {
    backgroundColor: COLORS.white,
    padding: vh * 2,
    marginBottom: vh * 2,
    borderRadius: vw * 6,
    borderColor: COLORS.black + 22,
    borderWidth: 2,
  },
  headerRow: {
    flexDirection: 'row',
    paddingVertical: vh * 1.5,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expandedAccordion: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.black + 22,
  },
  title: {
    fontSize: vw * 4.5,
    marginLeft: vw * 2,
  },
  accordionIcon: {
    width: vw * 5,
    height: vh * 2,
    objectFit: 'contain',
  },
  accordionBody: {
    backgroundColor: null,
    padding: 0,
  },
  grandTotalLabel: {
    fontSize: vw * 4.5,
  },
  grandTotalValue: {
    fontSize: vw * 4.5,
  },
  buttonContainer: {
    gap: vh * 1.5,
    backgroundColor: COLORS.white,
    padding: vh * 2,
  },
  next: {
    borderRadius: vw * 3,
    width: '100%',
  },
  nextButton: {
    paddingVertical: vh * 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  nextText: {
    fontSize: vh * 2,
    color: COLORS.white,
  },
  cancelText: {
    fontSize: vh * 2,
    color: COLORS.white,
  },
  cancel: {
    backgroundColor: COLORS.homeHeaderColor,
    padding: vw * 1.5,
    borderRadius: vw * 3,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingVertical: vh * 1.5,
  },
  checkBoxView: {
    height: vh * 2,
    width: vw * 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: vw,
    borderColor: COLORS.black + '66',
  },
  simpleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tickIcon: {
    height: '50%',
    width: '50%',
    resizeMode: 'contain',
  },
  multineLineRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  pickerContaienr: {
    width: '100%',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    alignItems: 'center',
    borderWidth: 1,
    paddingHorizontal: vw * 2,
    paddingVertical: vh * 2,
    flexDirection: 'row',
    borderRadius: vw * 2,
    borderColor: COLORS.borderColor,
  },
  dropDownArrow: {
    top: vh * 0.2,
    height: vh,
    width: vw * 10,
    resizeMode: 'contain',
    tintColor: COLORS.black + '88',
  },
  paymentTerms: {
    color: COLORS.black,
    fontSize: vh * 1.6,
  },
  progressBar: {
    width: '100%',
    height: vh * 1.5,
    marginBottom: vh * 2,
    borderRadius: vw * 2,
    backgroundColor: COLORS.grey,
  },
  filledBar: {
    width: '0%',
    height: '80%',
    borderRadius: vw * 2,
    backgroundColor: COLORS.green,
  },
  completionText: {
    textAlign: 'left',
    fontSize: vw * 3.5,
    marginVertical: vh,
  },
});

export default styles;
