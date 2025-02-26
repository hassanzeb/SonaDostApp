import {Image, Modal, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {COLORS} from '../../../theme/colors';
import {DMSansBold, DMSansSemiBold} from '../../../components';
import {vh, vw} from '../../../theme/dimenstion';
import {icons} from '../../../assets';
const SuccessModal = ({show, handleClose, invoiceNumber}) => {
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
            <Image source={icons.successCheck} style={styles.image} />
            <DMSansBold style={styles.title} name="Success" />
          </View>
          <DMSansSemiBold
            style={styles.text}
            name="Top Up request has been submitted successfully for approval."
          />
          <View>
            <DMSansBold style={styles.text} name="1BILL Invoice No:" />
            <View style={styles.copyInput}>
              <DMSansBold style={styles.inputText} name={invoiceNumber} />
              <TouchableOpacity style={styles.copyButton}>
                <Image source={icons.copy} style={styles.buttonImage} />
                <DMSansBold style={styles.buttonText} name="Copy" />
              </TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <DMSansSemiBold style={styles.closeText} name="Close" />
          </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {height: vw * 8, width: vw * 8, resizeMode: 'contain'},
  title: {fontSize: vw * 5},
  text: {fontSize: vw * 3.25, textAlign: 'left'},
  copyButton: {
    borderWidth: 1,
    backgroundColor: COLORS.black,
    borderRadius: vw * 2,
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: vw * 20,
    alignItems: 'center',
    height: vw * 8,
  },

  copyInput: {
    marginTop: vw,
    alignItems: 'center',
    borderRadius: vw * 2,
    borderColor: COLORS.black,
    borderWidth: 1,
    height: vh * 6,
    padding: vw * 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  buttonImage: {height: vw * 4, width: vw * 4, resizeMode: 'contain'},
  inputText: {fontSize: vw * 4},
  buttonText: {ontSize: vw * 3, color: COLORS.white},

  closeText: {color: COLORS.modalCloseButton, fontSize: vw * 4},
  closeButton: {
    alignContent: 'center',
    justifyContent: 'center',
    width: '100%',
    borderRadius: vw * 4,
    height: vh * 5,
    backgroundColor: COLORS.grey,
  },
});
