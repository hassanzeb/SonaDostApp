import {Image, Modal, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {COLORS} from '../../../theme/colors';
import {
  DMSansBold,
  DMSansSemiBold,
  InputField,
  Loading,
} from '../../../components';
import {vh, vw} from '../../../theme/dimenstion';
import LinearGradient from 'react-native-linear-gradient';
import {icons} from '../../../assets';
import {formatCurrency} from '../../../utils';

const TopUpRequestModal = ({
  handlePress,
  show,
  handleClose,
  setterForApiData,
  apiData,
  loading,
  balances,
}) => {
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
            <Image source={icons.topup} style={styles.image} />
            <DMSansBold style={styles.title} name="Top Up Request" />
          </View>
          <DMSansSemiBold
            style={styles.subheading}
            name={`Current Balance: Rs ${formatCurrency(balances?.CASH)}`}
          />
          <View>
            <InputField inputLabel="Payment Option" placeholder="For order" />
            <InputField
              maxLength={10}
              error={apiData?.error_Amount}
              value={apiData?.Amount}
              keyboardType="number-pad"
              onChangeText={value => {
                const cleanedValue = value?.replace(/[^0-9]/g, '');
                setterForApiData('Amount', cleanedValue);
              }}
              inputLabel="Amount"
              placeholder="Enter Amount"
            />
          </View>
          <LinearGradient colors={COLORS.orangeGradient} style={styles.button}>
            <TouchableOpacity
              disabled={loading}
              style={styles.button}
              onPress={handlePress}>
              {loading ? (
                <Loading
                  containerStyle={styles.loader}
                  size="small"
                  color={COLORS.white}
                />
              ) : (
                <DMSansSemiBold style={styles.saveText} name="Save" />
              )}
            </TouchableOpacity>
          </LinearGradient>
          <TouchableOpacity
            disabled={loading}
            style={[styles.button, styles.closeButton]}
            onPress={handleClose}>
            <DMSansSemiBold style={styles.closeText} name="Close" />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default TopUpRequestModal;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    backgroundColor: COLORS.black + 88,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    gap: vh,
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
    gap: vw,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    height: vw * 8,
    width: vw * 8,
    resizeMode: 'contain',
  },
  title: {
    fontSize: vw * 5,
  },
  subheading: {
    fontSize: vw * 3.5,
    textAlign: 'left',
    width: '100%',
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
  closeText: {
    color: COLORS.white,
    fontSize: vw * 4,
  },
  closeButton: {
    backgroundColor: COLORS.homeHeaderColor,
  },
  loader: {
    marginTop: 0,
  },
});
