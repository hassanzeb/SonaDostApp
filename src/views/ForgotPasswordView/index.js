import React from 'react';
import {icons} from '../../assets';
import {
  AuthView,
  DMSansRegular,
  InputField,
  NotoNastaliqSemiBold,
} from '../../components/index.js';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors.js';
import styles from './styles.js';
import {TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const ForgotPasswordView = ({
  onPressForgotPassword,
  onPressLogin,
  onPressBack,
  buttonText,
  heading,
  subHeading,
  data,
  urduText,
  loading,
  setterForApiData,
}) => {
  const renderView = (
    <>
      <InputField
        inputLabel="Dealer/Sale Officer ID"
        placeholder="Enter your Dealer/Sale Officer ID"
        autoComplete={'username'}
        textContentType={'username'}
        setIcon={icons.idCard}
        keyboardType="number-pad"
        error={data?.error_Id}
        value={data?.Id}
        onChangeText={text => setterForApiData('Id', text)}
      />
    </>
  );
  const image = icons.forgotPassword;

  return (
    <LinearGradient
      colors={COLORS.authBackgroundColor}
      style={styles.container}>
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        enableOnAndroid>
        <View style={styles.subContainer}>
          <AuthView
            handlePress={onPressForgotPassword}
            renderView={renderView}
            heading={heading}
            subheading={subHeading}
            buttonText={buttonText}
            icon={image}
            loading={loading}
            urduText={urduText}
            onPressBack={onPressBack}
          />
        </View>
      </KeyboardAwareScrollView>

      <View style={styles.textContainer}>
        <DMSansRegular style={styles.text} name="Remember password?" />
        <TouchableOpacity onPress={onPressLogin}>
          <DMSansRegular style={styles.textButton} name=" Log in" />
        </TouchableOpacity>
      </View>
      <View style={[styles.textContainer, styles.bottomSpace]}>
        <TouchableOpacity onPress={onPressLogin}>
          <NotoNastaliqSemiBold style={styles.textButton} name="لاگ ان کریں۔" />
        </TouchableOpacity>
        <NotoNastaliqSemiBold
          style={[styles.text, {width: '45%'}]}
          name="کیا آپ کو پاس ورڈ یاد ہے؟"
        />
      </View>
    </LinearGradient>
  );
};

export default ForgotPasswordView;
