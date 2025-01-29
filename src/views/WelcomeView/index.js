import {Image, ImageBackground, View} from 'react-native';
import React from 'react';
import {icons, images} from '../../assets';
import styles from './styles';
import {
  DMSansBold,
  DMSansMedium,
  DMSansRegular,
  IconButton,
  InputField,
  NotoNastaliqRegular,
} from '../../components';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const WelcomeView = () => {
  return (
    <ImageBackground
      style={styles.imageContainer}
      source={images.welcomeScreen}>
      <KeyboardAwareScrollView enableOnAndroid style={styles.container}>
        <View style={styles.row}>
          <Image style={styles.ffcLogo} source={images.logo2} />
          <Image style={styles.sonaLogo} source={images.sonaDost} />
        </View>
        <DMSansMedium
          style={styles.ffcHeading}
          name={'Fauji Fertilizer Company Limited'}
        />
        <DMSansBold style={styles.sonaDostHeading} name="Sona Dost" />
        <DMSansRegular style={styles.version} name={'Version 2.0'} />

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
        <DMSansRegular style={styles.uuid} name={'UUID = 97f8fdbf18fcec32'} />

        <IconButton
          containerStyle={styles.buttonContainer}
          buttonName={'Copy UUID'}
          icon={icons.copy}
        />
        <InputField secureTextEntry containerStyle={styles.inputContainer} />
        <IconButton buttonName={'Login'} icon={icons.login} />
      </KeyboardAwareScrollView>
    </ImageBackground>
  );
};

export default WelcomeView;
