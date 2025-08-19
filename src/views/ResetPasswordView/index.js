import {View} from 'react-native';
import React from 'react';
import {icons} from '../../assets/index.js';
import {AuthView, DMSansRegular, InputField} from '../../components/index.js';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors.js';
import styles from './styles.js';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import SuccessModal from './component/SuccessModal.js';

const ResetPasswordView = ({
  onPressReset,
  showModal,
  closeModal,
  onPressBack,
  buttonText,
  heading,
  passwordValidationText,
  subHeading,
  urduText,
  data,
  loading,
  setterForApiData,
  validatePassword,
}) => {
  const renderView = (
    <>
      <InputField
        inputLabel="New Password"
        placeholder="Enter your new password"
        secureTextEntry
        value={data?.password}
        error={data?.error_password}
        autoComplete={'password'}
        textContentType={'password'}
        onChangeText={text => setterForApiData('password', text)}
        onEndEditing={e => validatePassword(e.nativeEvent.text)}
      />
      <InputField
        value={data?.confirmPassword}
        error={data?.error_confirmPassword}
        inputLabel="Confirm Password"
        placeholder="Enter your new password"
        secureTextEntry
        autoComplete={'password'}
        textContentType={'password'}
        onChangeText={text => setterForApiData('confirmPassword', text)}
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
          loading={loading}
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
