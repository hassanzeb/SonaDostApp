import {Image, Modal, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {COLORS} from '../../../theme/colors';
import {
  DMSansBold,
  DMSansSemiBold,
  NotoNastaliqBold,
} from '../../../components';
import {vh, vw} from '../../../theme/dimenstion';
import {icons} from '../../../assets';
import LinearGradient from 'react-native-linear-gradient';
const SuccessModal = ({show, handleClose}) => {
  return (
    <Modal
      animationType="slide"
      transparent
      onRequestClose={handleClose}
      statusBarTranslucent
      visible={show}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.titleContainer}>
            <Image source={icons.resetModal} style={styles.image} />
            <DMSansBold style={styles.title} name="Signup Successful" />
            <DMSansBold style={styles.text} name="Signup Successful" />
            <NotoNastaliqBold
              style={styles.text}
              name="آپ کا پاس ورڈ کامیابی سے تبدیل ہو گیا ہے!"
            />
          </View>
          <LinearGradient
            colors={COLORS.orangeGradient}
            style={styles.buttonGradient}>
            <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
              <DMSansSemiBold
                style={styles.closeText}
                name="Continue to Login"
              />
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
    </Modal>
  );
};

export default SuccessModal;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.black + 88,
  },
  modalView: {
    gap: vw * 4,
    width: vw * 80,
    backgroundColor: 'white',
    borderRadius: vw * 4,
    padding: vw * 5,
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  titleContainer: {
    gap: vw * 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {height: vw * 15, width: vw * 15, resizeMode: 'contain'},
  title: {fontSize: vw * 5},
  text: {fontSize: vw * 3.5, textAlign: 'center'},

  closeText: {color: COLORS.white, fontSize: vw * 4},
  buttonGradient: {
    width: '100%',
    borderRadius: vw * 4,
    height: vh * 5,
  },
  closeButton: {
    alignContent: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
});
