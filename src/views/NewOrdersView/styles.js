import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';
import { vh, vw } from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    padding: '2%',
    marginTop: '4%',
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serialNumber: {
    fontSize: vw * 4.5,
    marginRight: vw * 1.5,
  },
  title: {
    fontSize: vw * 4.5,
  },
  icon: {
    width: vw * 5,
    height: vh * 3,
  },
  button: {
    marginVertical: vh * 4,
    backgroundColor: COLORS.buttonColor,
    width: '100%',
    borderRadius: vw * 3,
  },
  description: {
    fontSize: vw * 3.7,
    color: COLORS.descriptionColor,
    marginTop: vh * 0.5,
    textAlign: 'left',
  },
  
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: vh * 2,
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.borderColor,
    paddingTop: vh * 1.5,
  },
  
  footerText: {
    fontSize: vw * 3,
  },
  
});

export default styles;
