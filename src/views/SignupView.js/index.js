import React from 'react';
import {icons} from '../../assets';
import {DMSansBold, DMSansRegular, InputField} from '../../components';
import AuthView from '../../components/AuthView.js';
import {Image, TouchableOpacity, View} from 'react-native';
import styles from './styles.js';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors.js';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {SuccessModal} from './component/index.js';

const SignupView = ({
  payload,
  setpayload,
  handleSubmit,
  showModal,
  closeModal,
  onPressBack,
}) => {
  const heading = 'Signup';
  const subHeading =
    'Please enter the email associated with your account to get started.';
  const urduText =
    'براہ کرم اپنا ڈیلر آئی ڈی درج کریں اور اپنے اکاؤنٹ تک رسائی کے لیے ایک محفوظ پاس ورڈ بنائیں۔';
  const buttonText = 'Next';
  const passwordValidationText = [
    'Minimum length of 8 characters, including upper and lower-case letters digits, and punctuation.',
    'Digits, and punctuation (e.g., !@#$%^&*()_+|~-=`{}[]:";\'<>?,./).',
    'Case sensitivity is mandatory.',
  ];

  const renderView = (
    <>
      <InputField
        inputLabel="Dealer ID"
        placeholder="Enter Dealer ID"
        setIcon={icons.idCard}
        value={payload?.dealerId}
        onChangeText={text => setpayload({...payload, dealerId: text})}
      />
      <InputField
        inputLabel="Password"
        placeholder="Enter Password"
        secureTextEntry
        value={payload?.password}
        onChangeText={text => setpayload({...payload, password: text})}
      />
      <InputField
        inputLabel="Confirm Password"
        placeholder="Enter your password"
        secureTextEntry
        value={payload?.confirmPassword}
        onChangeText={text => setpayload({...payload, confirmPassword: text})}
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

  return (
    <LinearGradient
      colors={COLORS.authBackgroundColor}
      style={styles.container}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.paadingView}
        showsVerticalScrollIndicator={false}>
        <AuthView
          icon={icons.signup}
          renderView={renderView}
          heading={heading}
          subheading={subHeading}
          buttonText={buttonText}
          urduText={urduText}
          handlePress={handleSubmit}
          onPressBack={onPressBack}
        />
        <View style={styles.divider} />
        <View style={styles.deviceIdContainer}>
          <DMSansBold style={styles.label} name="Device ID" />
          <View style={styles.deviceId}>
            <DMSansBold style={styles.deviceIdValue} name="1234567890" />
            <LinearGradient
              style={styles.copyButtonGradient}
              colors={COLORS.orangeGradient}>
              <TouchableOpacity style={styles.copyButton}>
                <Image source={icons.copy} style={styles.copyImage} />
                <DMSansBold name="Copy" style={styles.copyText} />
              </TouchableOpacity>
            </LinearGradient>
          </View>
          <DMSansBold style={styles.label} name={`Device Name: ${'Samsung'}`} />
        </View>
        {/* <SuccessModal show={showModal} handleClose={closeModal} /> */}
      </KeyboardAwareScrollView>
    </LinearGradient>
  );
};

export default SignupView;
