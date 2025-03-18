import React from 'react';
import {icons} from '../../assets';
import {
  AuthView,
  DMSansBold,
  DMSansRegular,
  InputField,
} from '../../components';
import {Image, TouchableOpacity, View} from 'react-native';
import styles from './styles.js';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors.js';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const SignupView = ({
  payload,
  setpayload,
  handleSubmit,
  onPressBack,
  heading,
  subHeading,
  buttonText,
  urduText,
  passwordValidationText,
}) => {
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
        {passwordValidationText?.map((text, index) => (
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
      </KeyboardAwareScrollView>
    </LinearGradient>
  );
};

export default SignupView;
