import React from 'react';
import {icons, images} from '../../assets';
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
  handleSubmit,
  onPressBack,
  heading,
  subHeading,
  buttonText,
  urduText,
  data,
  passwordValidationText,
  setterForApiData,
  deviceId,
  loading,
  onPressRole,
  selectedRole,
  validatePassword,
  deviceName,
  copyToClipboard,
}) => {
  const renderView = (
    <>
      {selectedRole !== 'salesOfficer' && (
        <View style={styles.deviceIdContainer}>
          <DMSansBold style={styles.label} name="Device ID" />

          <View style={styles.deviceId}>
            <DMSansBold style={styles.deviceIdValue} name={deviceId ?? '--'} />
            <LinearGradient
              style={styles.copyButtonGradient}
              colors={COLORS.orangeGradient}>
              <TouchableOpacity
                onPress={copyToClipboard}
                style={styles.copyButton}>
                <Image source={icons.copy} style={styles.copyImage} />
                <DMSansBold name="Copy" style={styles.copyText} />
              </TouchableOpacity>
            </LinearGradient>
          </View>

          <DMSansBold
            style={styles.label}
            name={`Device Name: ${deviceName ?? '--'}`}
          />
        </View>
      )}
      <InputField
        inputLabel={`${
          selectedRole === 'dealer' ? 'Dealer' : 'Sales Officer'
        } ID`}
        placeholder={`Enter ${
          selectedRole === 'dealer' ? 'Dealer' : 'Sales Officer'
        } ID`}
        setIcon={icons.idCard}
        error={data?.error_id}
        value={data?.id}
        keyboardType="number-pad"
        onChangeText={text => setterForApiData('id', text)}
      />
      <InputField
        inputLabel="Password"
        placeholder="Enter Password"
        secureTextEntry
        error={data?.error_password}
        value={data?.password}
        onChangeText={text => setterForApiData('password', text)}
        onEndEditing={e => validatePassword(e.nativeEvent.text)}
      />
      <InputField
        inputLabel="Confirm Password"
        placeholder="Enter Confirm password"
        secureTextEntry
        value={data?.confirmPassword}
        error={data?.error_confirmPassword}
        onChangeText={text => setterForApiData('confirmPassword', text)}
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
          loading={loading}
          icon={images.sonaDost}
          renderView={renderView}
          heading={heading}
          subheading={subHeading}
          buttonText={buttonText}
          urduText={urduText}
          handlePress={handleSubmit}
          onPressBack={onPressBack}
          onPressRole={onPressRole}
          selectedRole={selectedRole}
          showTintOnLogo={false}
        />
        <View style={styles.divider} />
      </KeyboardAwareScrollView>
    </LinearGradient>
  );
};

export default SignupView;
