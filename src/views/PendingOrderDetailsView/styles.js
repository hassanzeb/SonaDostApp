import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';
import { vh, vw } from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    padding: '2%',
  },
  accordion: {
    backgroundColor: COLORS.white,
    padding: vh * 2,
    marginBottom: vh * 2,
    borderRadius: vw * 6,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: vw * 4.5,
  },
  icon: {
    width: vw * 5,
    height: vh * 3,
  },
  detailsContainer: {
    marginTop: vh,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: vh * 0.5,
    paddingVertical: vw,
  },
  detailLabel: {
    fontSize: vw * 3.7,
  },
  detailValue: {
    fontSize: vw * 3.7,
  },
  totalPending: {
    fontSize: vw * 4,
    marginTop: vh,
    paddingTop: vh,
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.lightGray,
  },
  timestamp: {
    fontSize: vw * 4,
    marginBottom: vh * 3,
    paddingLeft: vh,
    textAlign: 'left',
  },
  button: {
    marginVertical: vh * 4,
    borderRadius: vw * 2,
  },
});

export default styles;
