import React from 'react';
import {Image, Modal, StyleSheet, View} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import DMSansRegular from '../DMSansRegular';
import DMSansBold from '../DMSansBold';
import Button from '../Button';
import {icons} from '../../assets';
import LinearGradient from 'react-native-linear-gradient';

const ConfimrationModal = ({show, message, onPressYes, onPressNo}) => {
  return (
    <Modal
      animationType="slide"
      visible={show}
      transparent
      statusBarTranslucent>
      <View style={styles.container}>
        <View style={styles.subContainer}>
          <Image style={styles.confirmationPopup} source={icons.askIcon} />
          <DMSansBold style={styles.confirmation} name={'Confirmation'} />
          <DMSansRegular name={message ?? '-'} style={styles.message} />
          <View style={styles.row}>
            <LinearGradient
              style={styles.button}
              colors={COLORS.rejectedButtonGradient}>
              <Button
                onPress={onPressNo}
                buttonName={'No'}
                containerStyle={styles.customButton}
              />
            </LinearGradient>
            <LinearGradient
              style={styles.button}
              colors={COLORS.orangeGradient}>
              <Button
                onPress={onPressYes}
                buttonName={'Yes'}
                containerStyle={styles.customButton}
              />
            </LinearGradient>
          </View>
        </View>
      </View>
    </Modal>
  );
};
export default ConfimrationModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black + '88',
    justifyContent: 'center',
    alignItems: 'center',
  },
  subContainer: {
    width: '90%',
    borderRadius: vw * 3,
    paddingVertical: vh * 2,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
  },
  message: {
    fontSize: vw * 4,
    marginVertical: vh,
    textAlign: 'left',
  },
  confirmation: {
    marginVertical: vh * 0.5,
    fontSize: vw * 5,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  button: {
    height: vh * 5,
    borderRadius: vw * 3,
    width: '47%',
  },
  yesStyle: {
    backgroundColor: COLORS.green,
  },
  noStyle: {
    backgroundColor: COLORS.rejected,
  },
  confirmationPopup: {
    alignSelf: 'center',
    height: vh * 6,
    resizeMode: 'contain',
    width: vw * 20,
    marginVertical: vh,
  },
  customButton: {
    backgroundColor: 'transparent',
  },
});
