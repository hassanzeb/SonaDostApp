import {View} from 'react-native';
import React from 'react';
import AuthView from '../../components/AuthView.js/index.js';
import {icons} from '../../assets/index.js';
import {DMSansRegular, InputField} from '../../components/index.js';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors.js';
import styles from './styles.js';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import SuccessModal from './component/SuccessModal.js';

const ResetPasswordView = ({
  onPressReset,
  setNewPassword,
  setConfirmPassword,
  showModal,
  closeModal,
  onPressBack,
}) => {
  const heading = 'Reset Password';
  const subHeading =
    'Your new password must be unique from those previously used.';
  const urduText =
    'آپ کا نیا پاسورڈ پچھلے استعمال شدہ پاسورڈز سے منفرد ہونا چاہیے۔';
  const buttonText = 'Reset Password';

  const passwordValidationText = [
    'Minimum length of 8 characters, including upper and lower-case letters digits, and punctuation.',
    'Digits, and punctuation (e.g., !@#$%^&*()_+|~-=`{}[]:";\'<>?,./).',
    'Case sensitivity is mandatory.',
  ];

  const renderView = (
    <>
      <InputField
        inputLabel="New Password"
        placeholder="Enter your new password"
        secureTextEntry
        onChangeText={setNewPassword}
      />
      <InputField
        inputLabel="Confirm Password"
        placeholder="Enter your new password"
        secureTextEntry
        onChangeText={setConfirmPassword}
      />
      <View style={styles.requirements}>
        {passwordValidationText.map((text, index) => (
          <View style={styles.textContainer} key={index}>
            <DMSansRegular name="." style={styles.dot} />
            <DMSansRegular name={text} style={styles.text} />
          </View>
        ))}
      </View>
    </>
  );
  const image = icons.forgotPassword;
  return (
    <LinearGradient
      colors={COLORS.authBackgroundColor}
      style={styles.container}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.paadingView}
        showsVerticalScrollIndicator={false}>
        <AuthView
          renderView={renderView}
          heading={heading}
          subheading={subHeading}
          buttonText={buttonText}
          icon={image}
          urduText={urduText}
          handlePress={onPressReset}
          onPressBack={onPressBack}
        />
        <SuccessModal show={showModal} handleClose={closeModal} />
      </KeyboardAwareScrollView>
    </LinearGradient>
  );
};

export default ResetPasswordView;
