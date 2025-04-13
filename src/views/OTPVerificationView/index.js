import React, {Fragment} from 'react';
import {icons} from '../../assets/index.js';
import {OtpInput} from 'react-native-otp-entry';
import styles from './styles.js';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors.js';
import {AuthView, DMSansSemiBold, Loading} from '../../components/index.js';
import {TouchableOpacity, View} from 'react-native';

const OTPVerificationView = ({
  onPressResend,
  onPressVerify,
  onFillCode,
  onPressBack,
  loading = false,
  resendLoading = false,
}) => {
  const heading = 'OTP Verification';
  const subHeading = 'We’ve sent a code on your email address.';
  const urduText = 'ہم نے آپ کے ای میل پتے پر ایک کوڈ بھیج دیا ہے۔';
  const buttonText = 'Next';
  const renderView = (
    <OtpInput
      numberOfDigits={4}
      focusColor="green"
      autoFocus
      disabled={resendLoading}
      onFilled={onFillCode}
      focusStickBlinkingDuration={500}
      theme={{
        containerStyle: styles.otpContainer,
        pinCodeContainerStyle: styles.pinCodeContainer,
        pinCodeTextStyle: styles.pinCodeText,
        focusedPinCodeContainerStyle: styles.focusedInputStyle,
      }}
    />
  );
  const image = icons.otpVerification;
  return (
    <LinearGradient
      colors={COLORS.authBackgroundColor}
      style={styles.container}>
      <AuthView
        renderView={renderView}
        heading={heading}
        subheading={subHeading}
        buttonText={buttonText}
        icon={image}
        loading={loading}
        urduText={urduText}
        handlePress={onPressVerify}
        onPressBack={onPressBack}
      />
      {/* <View style={styles.counter}>
        <DMSansSemiBold name={'Send code again:'} style={styles.label} />
        <DMSansRegular name={'00:20'} style={styles.timer} />
      </View> */}
      {resendLoading ? (
        <Loading size="small" />
      ) : (
        <TouchableOpacity onPress={onPressResend} style={styles.resendButton}>
          <DMSansSemiBold name={'Resend'} style={styles.resend} />
        </TouchableOpacity>
      )}
    </LinearGradient>
  );
};

export default OTPVerificationView;
