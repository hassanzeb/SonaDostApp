import {Modal, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {COLORS} from '../../../theme/colors';
import {DMSansBold, DMSansMedium, DMSansSemiBold} from '../../../components';
import {vh, vw} from '../../../theme/dimenstion';
import LinearGradient from 'react-native-linear-gradient';
const RemarksModal = ({show, handleClose, data}) => {
  return (
    <Modal
      animationType="slide"
      transparent
      onRequestClose={handleClose}
      statusBarTranslucent
      visible={show}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <DMSansBold style={styles.title} name="Remarks" />
          <DMSansBold style={styles.text} name="Sales Officer: " />
          <DMSansMedium style={styles.date} name={data} />
          <DMSansMedium name={data.text} style={styles.remarks} />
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

export default RemarksModal;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.black + 88,
  },
  modalView: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: vw * 4,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 3,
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
  text: {fontSize: vw * 3.5, textAlign: 'left', marginTop: vh},
  date: {
    width: '100%',
    fontSize: vw * 3.5,
    marginTop: vh,
    textAlign: 'left',
  },
  button: {
    alignContent: 'center',
    justifyContent: 'center',
    width: '100%',
    borderRadius: vw * 4,
    height: vh * 5,
  },
  saveText: {color: 'white', fontSize: vw * 4},
  subheading: {
    flexDirection: 'row',
    width: '100%',
  },
  remarks: {
    fontSize: vw * 3.5,
    textAlign: 'left',
  },
});
