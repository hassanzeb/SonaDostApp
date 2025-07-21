import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {
  Button,
  ConfimrationModal,
  DMSansRegular,
  InputField,
  LottieLoader,
} from '../../components';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const ChangePasswordView = ({
  data,
  setterForApiData,
  handleSubmit,
  validatePassword,
  passwordValidationText,
  loading,
  showConfirmationModal,
  onPressSubmit,
  onPressNo,
}) => {
  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      enableOnAndroid
      style={styles.container}>
      <InputField
        inputLabel="Current Password"
        placeholder="Enter Current Password"
        secureTextEntry
        error={data?.error_oldPassword}
        value={data?.oldPassword}
        onChangeText={text => setterForApiData('oldPassword', text)}
      />
      <InputField
        inputLabel="Password"
        placeholder="Enter Password"
        secureTextEntry
        error={data?.error_password}
        value={data?.password}
        onChangeText={text => setterForApiData('password', text)}
        onEndEditing={e => validatePassword(e.nativeEvent.text)}
      />
      <InputField
        inputLabel="Confirm Password"
        placeholder="Enter Confirm password"
        secureTextEntry
        value={data?.confirmPassword}
        error={data?.error_confirmPassword}
        onChangeText={text => setterForApiData('confirmPassword', text)}
      />
      <View style={styles.requirements}>
        {passwordValidationText?.map((text, index) => (
          <View style={styles.textContainer} key={index}>
            <DMSansRegular name="." style={styles.dot} />
            <DMSansRegular name={text} style={styles.text} />
          </View>
        ))}
      </View>
      <Button
        onPress={onPressSubmit}
        buttonName={'Submit'}
        containerStyle={styles.button}
      />
      <ConfimrationModal
        show={showConfirmationModal}
        onPressYes={handleSubmit}
        onPressNo={onPressNo}
        message={'Are you sure you want to change the password?'}
      />
      <LottieLoader show={loading} />
    </KeyboardAwareScrollView>
  );
};
export default ChangePasswordView;
