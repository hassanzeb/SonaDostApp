import {Modal, StyleSheet, View, Image, TouchableOpacity} from 'react-native';
import {COLORS} from '../../../theme/colors';
import {vh, vw} from '../../../theme/dimenstion';
import {icons} from '../../../assets';
import {DMSansRegular} from '../../../components';
import LinearGradient from 'react-native-linear-gradient';

const BiometricModal = ({visible, onPressNo, onPressYes}) => {
  return (
    <Modal visible={visible} transparent>
      <View style={styles.container}>
        <View style={styles.subContainer}>
          <Image style={styles.alertIcon} source={icons.alert} />
          <DMSansRegular
            style={styles.messageText}
            name={
              'Continuing with login will disable biometric authentication. Are you sure you want to proceed?'
            }
          />
          <View style={styles.row}>
            <LinearGradient
              style={styles.buttonContainer}
              colors={COLORS.orangeGradient}>
              <TouchableOpacity onPress={onPressYes} style={styles.button}>
                <DMSansRegular style={styles.buttonText} name={'Yes'} />
              </TouchableOpacity>
            </LinearGradient>
            <LinearGradient
              style={styles.buttonContainer}
              colors={COLORS.errorButtonGradient}>
              <TouchableOpacity onPress={onPressNo} style={styles.button}>
                <DMSansRegular style={styles.buttonText} name={'No'} />
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </View>
    </Modal>
  );
};
export default BiometricModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.black + '88',
  },
  subContainer: {
    width: '90%',
    paddingVertical: vh * 2,
    borderRadius: vw * 2,
    paddingHorizontal: vw * 3,
    backgroundColor: COLORS.white,
  },
  alertIcon: {
    height: vh * 6,
    width: vw * 15,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  messageText: {
    marginTop: vh,
    textAlign: 'left',
    fontSize: vh * 1.7,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  buttonContainer: {
    marginTop: vh * 2,
    width: '45%',
    height: vh * 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: vw * 2,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: vh * 1.7,
  },
});
