import React from 'react';
import {icons} from '../../assets/index.js';
import {OtpInput} from 'react-native-otp-entry';
import styles from './styles.js';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors.js';
import {AuthView, DMSansSemiBold, Loading} from '../../components/index.js';
import {TouchableOpacity, View} from 'react-native';
import CountDown from 'react-native-countdown-component';

const OTPVerificationView = ({
  onPressResend,
  onPressVerify,
  onFillCode,
  onPressBack,
  countdownId,
  loading = false,
  onCompleteTime,
  resendLoading = false,
  disableReset,
}) => {
  const heading = 'OTP Verification';
  const subHeading = 'We’ve sent a code on your email address.';
  const urduText = 'ہم نے آپ کے ای میل پتے پر ایک کوڈ بھیج دیا ہے۔';
  const buttonText = 'Next';
  const renderView = (
    <OtpInput
      key={String(countdownId)}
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

      <View style={styles.counter}>
        <DMSansSemiBold name={'Send code again:'} style={styles.label} />
        <CountDown
          id={String(countdownId)}
          until={120}
          style={styles.space}
          digitTxtStyle={styles.digitTextStyle}
          digitStyle={styles.digitStyle}
          onFinish={onCompleteTime}
          timeToShow={['M', 'S']}
          timeLabels={{m: null, s: null}}
          showSeparator
        />
      </View>

      {resendLoading ? (
        <Loading size="small" />
      ) : (
        <TouchableOpacity
          disabled={disableReset}
          onPress={onPressResend}
          style={styles.resendButton}>
          <DMSansSemiBold
            name={'Resend'}
            style={[
              styles.resend,
              {color: disableReset ? COLORS.borderColor : COLORS.black},
            ]}
          />
        </TouchableOpacity>
      )}
    </LinearGradient>
  );
};

export default OTPVerificationView;
