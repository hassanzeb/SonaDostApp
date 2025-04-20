import {Image, Modal, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {COLORS} from '../../../theme/colors';
import {DMSansBold, DMSansSemiBold} from '../../../components';
import {vh, vw} from '../../../theme/dimenstion';
import {icons} from '../../../assets';
import LinearGradient from 'react-native-linear-gradient';
const SuccessModal = ({show, handleClose, orderNumber}) => {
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
            name="Your Sales Order has been submitted successfully."
          />
          {/* <View style={styles.orderNumberText}>
            <DMSansBold style={styles.text} name="Your Sale Order No: " />
            <DMSansBold style={styles.text} name={orderNumber} />
          </View> */}
          <LinearGradient colors={COLORS.orangeGradient} style={styles.button}>
            <TouchableOpacity style={styles.button} onPress={handleClose}>
              <DMSansSemiBold style={styles.saveText} name="Continue" />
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
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {height: vw * 8, width: vw * 8, resizeMode: 'contain'},
  title: {fontSize: vw * 5},
  text: {fontSize: vw * 3.5, textAlign: 'left'},
  button: {
    alignContent: 'center',
    justifyContent: 'center',
    width: '100%',
    borderRadius: vw * 4,
    height: vh * 5,
  },
  saveText: {color: 'white', fontSize: vw * 4},
  orderNumberText: {
    flexDirection: 'row',
  },
});
