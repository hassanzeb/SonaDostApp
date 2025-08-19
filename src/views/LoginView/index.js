import React from 'react';
import {icons, images} from '../../assets/index.js';
import {
  AuthView,
  DMSansRegular,
  DMSansSemiBold,
  InputField,
  NotoNastaliqSemiBold,
} from '../../components/index.js';
import {Image, Platform, TouchableOpacity, View} from 'react-native';
import styles from './styles.js';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors.js';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import BiometricModal from './components/BiometricModal.js';

const LoginView = ({
  data,
  onPressLogin,
  onPressSignUp,
  onPressForgotPassword,
  buttonText,
  heading,
  urduText,
  subHeading,
  setterForApiData,
  loading,
  onPressYes,
  onPressNo,
  showBiometricModal,
  onPressToucdId,
  wrongAttempt,
}) => {
  const renderView = (
    <>
      <InputField
        inputLabel="ID"
        placeholder="Enter ID"
        setIcon={icons.idCard}
        value={data?.Id}
        error={data?.error_Id}
        autoComplete={'username'}
        textContentType={'username'}
        onChangeText={text => setterForApiData('Id', text)}
      />
      <InputField
        inputLabel="Password"
        placeholder="Enter Password"
        secureTextEntry
        value={data?.password}
        autoComplete={'password'}
        textContentType={'password'}
        error={data?.error_password}
        onChangeText={text => setterForApiData('password', text)}
      />
      <TouchableOpacity
        style={styles.forgotPasswordContainer}
        onPress={onPressForgotPassword}>
        <DMSansSemiBold name="Forgot Password?" style={styles.forgotPassword} />
      </TouchableOpacity>
    </>
  );

  return (
    <LinearGradient
      colors={COLORS.authBackgroundColor}
      style={styles.container}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.paadingView}
        showsVerticalScrollIndicator={false}>
        <View style={styles.subContainer}>
          <AuthView
            icon={images.sonaDost}
            renderView={renderView}
            heading={heading}
            subheading={subHeading}
            buttonText={buttonText}
            urduText={urduText}
            loading={loading}
            showTintOnLogo={false}
            disableLogin={wrongAttempt == 3}
            handlePress={onPressLogin}
          />
          <View style={styles.biometricContainer}>
            {Platform.OS === 'ios' && (
              <TouchableOpacity
                disabled={wrongAttempt == 3}
                onPress={onPressToucdId}
                style={styles.biometricButton}>
                <Image source={icons.faceID} style={styles.biometricIcon} />
              </TouchableOpacity>
            )}
            {Platform.OS === 'android' && (
              <TouchableOpacity
                disabled={wrongAttempt == 3}
                onPress={onPressToucdId}
                style={styles.biometricButton}>
                <Image source={icons.touchID} style={styles.biometricIcon} />
              </TouchableOpacity>
            )}
            <DMSansSemiBold style={styles.biometricText} name="Use Biometric" />
          </View>
        </View>
        <View style={styles.footer}>
          <View style={styles.textContainer}>
            <DMSansRegular style={styles.text} name="Don't have an account?" />
            <TouchableOpacity onPress={onPressSignUp}>
              <DMSansSemiBold style={styles.textButton} name=" Sign Up" />
            </TouchableOpacity>
          </View>
          <View style={styles.textContainer}>
            <TouchableOpacity onPress={onPressSignUp}>
              <NotoNastaliqSemiBold
                style={styles.textButton}
                name="سائن اپ کریں۔"
              />
            </TouchableOpacity>
            <NotoNastaliqSemiBold style={styles.text} name="اکاؤنٹ نہیں ہے؟ " />
          </View>
        </View>
      </KeyboardAwareScrollView>
      <BiometricModal
        visible={showBiometricModal}
        onPressNo={onPressNo}
        onPressYes={onPressYes}
      />
    </LinearGradient>
  );
};

export default LoginView;
