import React from 'react';
import {icons} from '../../assets';
import AuthView from '../../components/AuthView.js';
import {InputField} from '../../components/index.js';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors.js';
import styles from './styles.js';

const ForgotPasswordView = () => {
  const heading = 'Forgot Password?';
  const subHeading =
    'Enter your email, and follow the reset link to create a new password.';
  const buttonText = 'Send code';
  const urduText =
    'اپنا ای میل درج کریں، اور نیا پاسورڈ بنانے کے لیے ریسٹ لنک پر کلک کریں۔';
  const renderView = (
    <>
      <InputField
        inputLabel="Email Address"
        placeholder="Enter your email address"
        setIcon={icons.mail}
      />
    </>
  );
  const image = icons.forgotPassword;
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
      />
    </LinearGradient>
  );
};

export default ForgotPasswordView;
