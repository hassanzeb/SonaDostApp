import {Image, Modal, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {COLORS} from '../../../theme/colors';
import {
  DMSansBold,
  DMSansMedium,
  DMSansRegular,
  DMSansSemiBold,
} from '../../../components';
import {vh, vw} from '../../../theme/dimenstion';
import {icons} from '../../../assets';
import LinearGradient from 'react-native-linear-gradient';
import Toast from 'react-native-toast-message';
const SuccessModal = ({show = false, handleClose, copyToClipboard, id}) => {
  return (
    <Modal
      animationType="slide"
      transparent
      onRequestClose={handleClose}
      statusBarTranslucent
      visible={show}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Image style={styles.submitted} source={icons.submitted} />
          <DMSansMedium
            style={styles.text}
            name={'Request Submitted\nSuccessfully!'}
          />
          <DMSansRegular
            style={styles.approvedText}
            name={
              'Your uplift request has been sent for processing. You will be notified once it is reviewed and invoiced.'
            }
          />
          <DMSansBold style={styles.idHeading} name="Authority ID" />

          <View style={styles.copyInput}>
            <DMSansBold style={styles.inputText} name={id} />
            <TouchableOpacity
              onPress={() => copyToClipboard()}
              activeOpacity={0.8}
              style={styles.copyButton}>
              <Image source={icons.copy} style={styles.buttonImage} />
              <DMSansBold style={styles.buttonText} name="Copy" />
            </TouchableOpacity>
          </View>
          <LinearGradient
            style={styles.borderRadiusView}
            colors={COLORS.orangeGradient}>
            <TouchableOpacity style={styles.button} onPress={handleClose}>
              <DMSansSemiBold style={styles.saveText} name="Continue" />
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
      <Toast />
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
    width: '80%',
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 5,
    backgroundColor: COLORS.white,
    borderRadius: vw * 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  submitted: {
    height: vh * 6,
    width: vw * 20,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  title: {
    fontSize: vw * 5,
  },
  text: {
    marginVertical: vh,
    fontSize: vw * 4.7,
    textAlign: 'center',
  },
  button: {
    alignContent: 'center',
    justifyContent: 'center',
    width: '100%',
    borderRadius: vw * 4,
    height: vh * 5,
  },
  saveText: {
    color: COLORS.white,
    fontSize: vw * 4,
  },
  orderNumberText: {
    flexDirection: 'row',
  },
  approvedText: {
    fontSize: vw * 3.5,
    textAlign: 'center',
  },
  borderRadiusView: {
    borderRadius: vw * 2.5,
    marginTop: vh * 2,
  },
  copyInput: {
    marginTop: vh,
    height: vh * 5.5,
    alignItems: 'center',
    borderRadius: vw * 2,
    borderColor: COLORS.black + '88',
    borderWidth: 1,
    paddingVertical: vh,
    paddingHorizontal: vw * 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  buttonImage: {
    height: vw * 4,
    width: vw * 4,
    resizeMode: 'contain',
  },
  copyButton: {
    height: '100%',
    paddingHorizontal: vw * 2,
    borderWidth: 1,
    backgroundColor: COLORS.black,
    borderRadius: vw * 2,
    flexDirection: 'row',
    width: '30%',
    alignItems: 'center',
  },
  inputText: {
    fontSize: vh * 1.4,
    width: '68%',
    textAlign: 'left',
  },
  closeButton: {
    alignContent: 'center',
    justifyContent: 'center',
    width: '100%',
    borderRadius: vw * 4,
    height: vh * 5,
    backgroundColor: COLORS.closeButton,
  },
  buttonText: {
    fontSize: vw * 3,
    color: COLORS.white,
    marginLeft: vw,
  },
  idHeading: {
    textAlign: 'left',
    fontSize: vw * 4,
    marginTop: vh,
  },
});
