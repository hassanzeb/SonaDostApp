import React from 'react';
import {ImageBackground, ScrollView, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {
  DMSansBold,
  DMSansRegular,
  IconButton,
  TwoScreensHeader,
} from '../../components';
import styles from './styles';
import {icons, images} from '../../assets';
import {vh} from '../../theme/dimenstion';

const DisclaimerView = ({onPresssIAgree}) => {
  return (
    <ImageBackground
      style={styles.imageContainer}
      source={images.welcomeScreen}>
      <KeyboardAwareScrollView enableOnAndroid style={styles.container}>
        <TwoScreensHeader />
        <ScrollView
          contentContainerStyle={styles.padding}
          style={styles.dislaimerView}>
          <DMSansBold
            style={[styles.boldText, {marginTop: 0, marginVertical: vh}]}
            name="[Sona Dost Disclaimer]"
          />
          <DMSansRegular
            style={styles.dislaimerText}
            name={
              'This mobile application has been developed for the sole purpose of facilitating our dealers in their businesses and providing dealers valuable information related to Fertilizers and Agri services. This mobile application has been developed, is owned and run by the Fauji Fertilizer Company Ltd. The user’s access to this app is subject to the terms and conditions laid down in this disclaim\n \n \nBy using this application and availing its services is in any way, the user is agreeing to comply with and be bound by all the rules laid down in the agreement. If you are unwilling to be bound by these rules in any way whatsoever, please do not use this application in any way.'
            }
          />
          <DMSansRegular
            style={styles.dislaimerText}
            name={
              '\n\nAll payment transactions made through the Sona Dost 2.0 application are solely the responsibility of the dealer and the banking institution involved. FFC (Fauji Fertilizer Company) holds no responsibility or liability for any issues, delays, failures, or disputes arising during or after the payment process. Dealers are advised to ensure the accuracy of payment details and follow up directly with their respective banks in case of any concerns. FFC does not intervene in or guarantee the resolution of any payment-related matters.'
            }
          />
          <DMSansBold
            style={styles.boldText}
            name={'Intellectual Property Rights'}
          />
        </ScrollView>
        <IconButton
          onPress={onPresssIAgree}
          icon={icons.checked}
          isNew={false}
          buttonName={'I agree to Terms and Conditions'}
          containerStyle={styles.buttonContainer}
        />
      </KeyboardAwareScrollView>
    </ImageBackground>
  );
};

export default DisclaimerView;
