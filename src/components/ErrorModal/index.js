import React from 'react';
import {Image, StyleSheet, TouchableOpacity, View, Modal} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {icons} from '../../assets';
import DMSansBold from '../DMSansBold';
import LinearGradient from 'react-native-linear-gradient';
import DMSansMedium from '../DMSansMedium';
import {useDispatch, useSelector} from 'react-redux';
import {setErrorModal} from '../../redux/generalSlice';

const ErrorModal = () => {
  const {showErrorModal = false, errorMessage} = useSelector(
    state => state.general,
  );

  const dispatch = useDispatch();

  const onCloseModal = () => {
    dispatch(setErrorModal({show: false, message: ''}));
  };
  return (
    <Modal
      animationType="fade"
      statusBarTranslucent
      visible={showErrorModal}
      transparent>
      <View style={styles.container}>
        <View style={styles.subContainer}>
          <View style={styles.row}>
            <Image style={styles.errorIcon} source={icons.alert} />
            <DMSansBold style={styles.oops} name="Error!" />
          </View>
          <DMSansMedium
            style={styles.errorMessage}
            name={
              typeof errorMessage === 'string'
                ? errorMessage == ''
                  ? 'Something went wrong'
                  : errorMessage
                : 'Something went wrong'
            }
          />
          <TouchableOpacity style={styles.button} onPress={onCloseModal}>
            <LinearGradient
              style={styles.button}
              colors={COLORS.errorButtonGradient}>
              <DMSansBold style={styles.continueText} name="Continue" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};
export default ErrorModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black + '88',
    justifyContent: 'center',
    alignItems: 'center',
  },
  subContainer: {
    width: '90%',
    paddingTop: vh * 4,
    paddingBlock: vh * 2,
    paddingHorizontal: vw * 3,
    backgroundColor: COLORS.white,
    borderRadius: vw * 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  errorIcon: {
    height: vh * 5,
    width: vw * 10,
    resizeMode: 'contain',
  },
  oops: {
    fontSize: vh * 2.7,
    marginLeft: vw * 4,
    color: COLORS.errorColor,
  },
  button: {
    width: '100%',
    height: vh * 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: vh * 2,
    borderRadius: vw * 3,
  },
  continueText: {
    color: COLORS.white,
    fontSize: vh * 1.8,
  },
  errorMessage: {
    marginVertical: vh,
    textAlign: 'left',
    fontSize: vh * 1.9,
  },
});
