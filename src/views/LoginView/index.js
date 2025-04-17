import React from 'react';
import {icons} from '../../assets/index.js';
import {
  AuthView,
  DMSansRegular,
  DMSansSemiBold,
  InputField,
  NotoNastaliqSemiBold,
} from '../../components/index.js';
import {Image, TouchableOpacity, View} from 'react-native';
import styles from './styles.js';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors.js';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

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
}) => {
  const renderView = (
    <>
      <InputField
        inputLabel="ID"
        placeholder="Enter ID"
        setIcon={icons.idCard}
        value={data?.Id}
        error={data?.error_Id}
        onChangeText={text => setterForApiData('Id', text)}
      />
      <InputField
        inputLabel="Password"
        placeholder="Enter Password"
        secureTextEntry
        value={data?.password}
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
            icon={icons.login}
            renderView={renderView}
            heading={heading}
            subheading={subHeading}
            buttonText={buttonText}
            showOnlyLogo={true}
            urduText={urduText}
            loading={loading}
            handlePress={onPressLogin}
          />
          <View style={styles.biometricContainer}>
            <TouchableOpacity style={styles.biometricButton}>
              <Image source={icons.faceID} style={styles.biometricIcon} />
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.biometricButton}>
              <Image source={icons.touchID} style={styles.biometricIcon} />
            </TouchableOpacity>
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
    </LinearGradient>
  );
};

export default LoginView;
