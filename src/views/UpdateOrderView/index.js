import React from 'react';
import {TextInput, View} from 'react-native';
import styles from './styles';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {
  Button,
  ConfimrationModal,
  DMSansSemiBold,
  Loading,
  LottieLoader,
  SuccessModal,
  ValuePicker,
} from '../../components';
import {COLORS} from '../../theme/colors';
import LinearGradient from 'react-native-linear-gradient';

const UpdateOrderView = ({
  requestData,
  products,
  issuingStores,
  onSelectValue,
  onChangeText,
  psLoading,
  showModal,
  onPressNo,
  onPressYes,
  onCloseModal,
  successModal,
  onPressSave,
  message,
  loading,
  paymentTerms,
}) => {
  return (
    <View style={styles.container}>
      {psLoading ? (
        <Loading />
      ) : (
        <KeyboardAwareScrollView showsVerticalScrollIndicator={false}>
          <ValuePicker
            list={products}
            onSelectValue={obj => onSelectValue('product', obj)}
            value={requestData?.ProductDesc}
            placeholder={'Select Product'}
            label={'Product'}
          />
          <DMSansSemiBold style={styles.labelText} name={'Quantity'} />
          <TextInput
            value={requestData?.Quantity?.toString()}
            onChangeText={onChangeText}
            placeholderTextColor={COLORS.black + '88'}
            keyboardType="number-pad"
            placeholder="Enter Bags"
            maxLength={5}
            style={styles.inputContainer}
          />
          {requestData?.Location !== '01' && (
            <ValuePicker
              value={requestData?.StoreDesc}
              onSelectValue={e => onSelectValue('store', e)}
              list={issuingStores}
              placeholder={'Select Stores'}
              label={'Stores'}
            />
          )}
          {requestData?.PaymentMode === '02' && (
            <ValuePicker
              value={requestData?.PayTermDesc}
              onSelectValue={e => onSelectValue('paymentMode', e)}
              list={paymentTerms}
              placeholder={'Select Payment Terms'}
              label={'Payment Terms'}
            />
          )}
          <LinearGradient style={styles.button} colors={COLORS.orangeGradient}>
            <Button
              onPress={onPressSave}
              buttonName={'Save'}
              containerStyle={styles.customButton}
            />
          </LinearGradient>
        </KeyboardAwareScrollView>
      )}

      <SuccessModal
        handleClose={onCloseModal}
        message={message}
        show={successModal}
      />
      <ConfimrationModal
        onPressNo={onPressNo}
        onPressYes={onPressYes}
        show={showModal}
        message={'Are you sure you want to update ?'}
      />
      <LottieLoader show={loading} />
    </View>
  );
};
export default UpdateOrderView;
