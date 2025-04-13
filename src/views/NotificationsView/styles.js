import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';
import { vw, vh } from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    padding: '4%',
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: vh * 2,
    borderRadius: vw * 5,
    marginBottom: vh * 2,
    justifyContent: 'space-between', 
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center', 
  },
  circle: {
    width: vw * 13,
    height: vw * 13,
    borderRadius: vh * 6,
    backgroundColor: COLORS.buttonColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifNo: {
    fontSize: vw * 6,
    color: COLORS.white,
  },
  textContainer: {
    marginLeft: vw * 3,
  },
  title: {
    fontSize: vw * 4,
  },
  titleUrdu: {
    textAlign:'left',
    fontSize: vw * 3.5,
  },
  icon: {
    objectFit: 'contain',
    width: vw * 5,
  },
});

export default styles;
