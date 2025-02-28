import {ImageBackground} from 'react-native';
import React from 'react';
import {icons, images} from '../../assets';
import styles from './styles';
import {
  DMSansRegular,
  IconButton,
  InputField,
  NotoNastaliqRegular,
  TwoScreensHeader,
} from '../../components';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const WelcomeView = ({onPressLogin, deviceId}) => {
  return (
    <ImageBackground
      style={styles.imageContainer}
      source={images.welcomeScreen}>
      <KeyboardAwareScrollView enableOnAndroid style={styles.container}>
        <TwoScreensHeader />
        <DMSansRegular
          style={styles.notSuccessfulText}
          name={
            'Your authentication not successful. Please send given UUID to Head of Sales District or enter password to login.'
          }
        />
        <NotoNastaliqRegular
          style={styles.notSuccessfulTextUrudu}
          name={
            'آپ کی تصدیق نہیں ہو سکی۔ براہِ کرم نیچے دی گئی آئی ڈی افسر کو بھیجیں یا لاگ ان کے لیے پاس ورڈ درج کریں۔'
          }
        />
        <DMSansRegular style={styles.uuid} name={`UUID =${deviceId}`} />

        <IconButton
          containerStyle={styles.buttonContainer}
          buttonName={'Copy UUID'}
          icon={icons.copy}
        />
        <InputField
          secureTextEntry
          containerStyle={styles.inputContainer}
          inputLabel="Dealer ID"
          placeholder="Enter your password"
        />
        <IconButton
          onPress={onPressLogin}
          buttonName={'Login'}
          icon={icons.login}
        />
      </KeyboardAwareScrollView>
    </ImageBackground>
  );
};

export default WelcomeView;
