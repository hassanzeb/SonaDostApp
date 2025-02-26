import {StyleSheet} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  noteView: {
    paddingVertical: vh * 2.5,
    paddingHorizontal: vw * 3,
    backgroundColor: COLORS.white,
  },
  fundTransferText: {
    textAlign: 'left',
    fontSize: vh * 1.7,
  },
  subContainer: {
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 2,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    marginTop: vh * 2,
  },
  cardView: {
    width: '48%',
    marginHorizontal: '1%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingVertical: vh * 2,
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 3,
  },
  logoImage: {
    height: vh * 4,
    width: vw * 25,
    resizeMode: 'contain',
  },
  cardText: {
    marginTop: vh,
    fontSize: vh * 1.7,
  },
  arrowImage: {
    marginTop: vh * 1.5,
    width: vw * 10,
    height: vh * 2,
    resizeMode: 'contain',
  },
  urduText: {
    marginTop: vh,
  },
});
export default styles;
