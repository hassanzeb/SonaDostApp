import React, {useState} from 'react';
import {icons} from '../../assets';
import AuthView from '../../components/AuthView.js';
import {
  DMSansRegular,
  InputField,
  NotoNastaliqSemiBold,
} from '../../components/index.js';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors.js';
import styles from './styles.js';
import {TouchableOpacity, View} from 'react-native';

const ForgotPasswordView = ({
  email,
  onPressForgotPassword,
  onChangeText,
  onPressLogin,
  sent,
  onPressBack,
}) => {
  const heading = 'Forgot Password?';
  const subHeading = sent
    ? `We’ve sent a code to ${'ta******ses@gmail.com'}`
    : 'Enter your email, and follow the reset link to create a new password.';
  const buttonText = 'Reset';
  const urduText = sent
    ? `ہم نے کوڈ ${'ta******ses@gmail.com'} پر بھیج دیا ہے۔`
    : 'اپنا ای میل درج کریں، اور نیا پاسورڈ بنانے کے لیے ریسٹ لنک پر کلک کریں۔';
  const renderView = (
    <>
      <InputField
        inputLabel="Email Address"
        placeholder="Enter your email address"
        setIcon={icons.mail}
        onChangeText={onChangeText}
        value={email}
      />
    </>
  );
  const image = icons.forgotPassword;

  return (
    <LinearGradient
      colors={COLORS.authBackgroundColor}
      style={styles.container}>
      <View style={styles.subContainer}>
        <AuthView
          handlePress={onPressForgotPassword}
          renderView={renderView}
          heading={heading}
          subheading={subHeading}
          buttonText={buttonText}
          icon={image}
          urduText={urduText}
          onPressBack={onPressBack}
        />
      </View>
      <View style={styles.textContainer}>
        <DMSansRegular style={styles.text} name="Remember password?" />
        <TouchableOpacity onPress={onPressLogin}>
          <DMSansRegular style={styles.textButton} name=" Log in" />
        </TouchableOpacity>
      </View>
      <View style={styles.textContainer}>
        <TouchableOpacity onPress={onPressLogin}>
          <NotoNastaliqSemiBold style={styles.textButton} name="لاگ ان کریں۔" />
        </TouchableOpacity>
        <NotoNastaliqSemiBold
          style={styles.text}
          name="کیا آپ کو پاس ورڈ یاد ہے؟"
        />
      </View>
    </LinearGradient>
  );
};

export default ForgotPasswordView;
