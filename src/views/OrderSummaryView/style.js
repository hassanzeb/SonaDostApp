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
    marginBottom: vh * 1.5,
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
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expandedAccordion: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.black + 22,
  },
  title: {
    fontSize: vw * 4.5,
  },
  accordionIcon: {
    width: vw * 5,
    height: vh * 3,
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
    color: COLORS.black + 80,
  },
  cancel: {
    backgroundColor: COLORS.grey,
    padding: vw * 1.5,
    borderRadius: vw * 3,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingVertical: vh * 1.5,
  },
});

export default styles;
