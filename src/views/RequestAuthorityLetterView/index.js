import React from 'react';
import {TextInput, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {
  ConfimrationModal,
  DetailsContainer,
  DMSansBold,
  DMSansSemiBold,
  LottieLoader,
  ValuePicker,
} from '../../components';
import {COLORS} from '../../theme/colors';
import {vh} from '../../theme/dimenstion';
import LinearGradient from 'react-native-linear-gradient';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {SuccessModal} from './components';

const RequestAuthorityLetterView = ({
  orderDetails,
  selectedOrder,
  loading,
  orders,
  setSeleectedOrder,
  onChange,
  details,
  createRequest,
  showSuccessModal,
  authorityId,
  copyToClipboard,
  onCloseModal,
  onPressSubmit,
  onPressNo,
  showConfirmationModal,
}) => {
  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        enableOnAndroid
        showsVerticalScrollIndicator={false}>
        <ValuePicker
          list={
            orders?.length > 0
              ? orders?.map(item => ({
                  ...item,
                  label: item?.SalesDocument,
                  value: item?.SalesDocument,
                }))
              : []
          }
          onSelectValue={setSeleectedOrder}
          value={selectedOrder?.value}
          labelStyle={[styles.labelText, {marginVertical: vh}]}
          label={'Sale Order'}
          placeholder={'--Select Sale Order--'}
        />
        {selectedOrder && (
          <DetailsContainer
            customStyleContainer={styles.detailsContainer}
            details={orderDetails}
          />
        )}
        <DMSansSemiBold
          style={styles.labelText}
          name={'Quantity to be uplifted (Bags)'}
        />
        <TextInput
          value={details?.quantity ? details?.quantity.toString() : ''}
          placeholderTextColor={COLORS.black + '88'}
          keyboardType="number-pad"
          placeholder="Enter Quantiy (Bags)"
          maxLength={5}
          onChangeText={text => onChange('quantity', text)}
          style={styles.inputContainer}
        />
        <DMSansSemiBold
          style={styles.labelText}
          name={'Authorized Person Name'}
        />
        <TextInput
          value={details?.name}
          placeholderTextColor={COLORS.black + '88'}
          placeholder="Enter Name"
          maxLength={50}
          autoComplete={'name'}
          textContentType={'name'}
          onChangeText={text => onChange('name', text)}
          style={styles.inputContainer}
        />
        <DMSansSemiBold
          style={styles.labelText}
          name={'Authorized Person Mobile Number'}
        />
        <TextInput
          value={details?.phone}
          placeholderTextColor={COLORS.black + '88'}
          placeholder="Enter Mobile Number"
          maxLength={13}
          keyboardType="phone-pad"
          autoComplete={'tel-national'}
          textContentType={'telephoneNumber'}
          onChangeText={text => onChange('phone', text)}
          style={styles.inputContainer}
        />

        <DMSansSemiBold
          style={styles.labelText}
          name={'Authorized Person CNIC'}
        />
        <TextInput
          value={details?.cnic}
          placeholderTextColor={COLORS.black + '88'}
          keyboardType="number-pad"
          placeholder="XXXXX-XXXXXXX-X"
          maxLength={15}
          style={styles.inputContainer}
          onChangeText={text => onChange('cnic', text)}
        />
        <DMSansSemiBold
          style={styles.labelText}
          name={'Vehicle Number (Optional)'}
        />
        <TextInput
          value={details?.vehicle}
          placeholderTextColor={COLORS.black + '88'}
          placeholder="ABC-1234"
          maxLength={10}
          style={styles.inputContainer}
          onChangeText={text => onChange('vehicle', text)}
        />
        <LinearGradient colors={COLORS?.orangeGradient} style={styles.next}>
          <TouchableOpacity onPress={onPressSubmit} style={styles.nextButton}>
            <DMSansBold name={'Submit'} style={styles.nextText} />
          </TouchableOpacity>
        </LinearGradient>
      </KeyboardAwareScrollView>
      <SuccessModal
        handleClose={onCloseModal}
        copyToClipboard={copyToClipboard}
        id={authorityId}
        show={showSuccessModal}
      />
      <ConfimrationModal
        onPressYes={createRequest}
        onPressNo={onPressNo}
        message={'Are you sure you want to request authority letter ?'}
        show={showConfirmationModal}
      />
      <LottieLoader show={loading} />
    </View>
  );
};
export default RequestAuthorityLetterView;
