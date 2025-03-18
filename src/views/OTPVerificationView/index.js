import React from 'react';
import AuthView from '../../components/AuthView.js';
import {icons} from '../../assets/index.js';
import {OtpInput} from 'react-native-otp-entry';
import styles from './styles.js';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors.js';
import {DMSansRegular, DMSansSemiBold} from '../../components/index.js';
import {TouchableOpacity, View} from 'react-native';

const OTPVerificationView = ({
  onPressResend,
  onPressVerify,
  onFillCode,
  onPressBack,
}) => {
  const heading = 'OTP Verification';
  const subHeading = 'We’ve sent a code on your email address.';
  const urduText = 'ہم نے آپ کے ای میل پتے پر ایک کوڈ بھیج دیا ہے۔';
  const buttonText = 'Next';
  const renderView = (
    <>
      <OtpInput
        numberOfDigits={4}
        focusColor="green"
        onFilled={onFillCode}
        focusStickBlinkingDuration={500}
        theme={{
          containerStyle: styles.otpContainer,
          pinCodeContainerStyle: styles.pinCodeContainer,
          pinCodeTextStyle: styles.pinCodeText,
          focusedPinCodeContainerStyle: styles.focusedInputStyle,
        }}
      />
    </>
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
        urduText={urduText}
        handlePress={onPressVerify}
        onPressBack={onPressBack}
      />
      <View style={styles.counter}>
        <DMSansSemiBold name={'Send code again:'} style={styles.label} />
        <DMSansRegular name={'00:20'} style={styles.timer} />
      </View>
      <View style={styles.resendButton}>
        <TouchableOpacity onPress={onPressResend}>
          <DMSansSemiBold name={'Resend'} style={styles.resend} />
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default OTPVerificationView;
