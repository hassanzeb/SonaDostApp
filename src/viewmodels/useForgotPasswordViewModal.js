import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';

const useForgotPasswordViewModel = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const onChangeText = text => setEmail(text);
  const navigation = useNavigation();
  const onPressForgotPassword = () => {
    setSent(true);
    navigation.replace('OtpVerification', {email, type: 'reset'});
  };
  const onPressLogin = () => {
    navigation.navigate('Login');
  };
  const onPressBack = () => navigation.goBack();
  const heading = 'Forgot Password?';
  const subHeading = sent
    ? `We’ve sent a code to ${'ta******ses@gmail.com'}`
    : 'Enter your email, and follow the reset link to create a new password.';
  const buttonText = 'Reset';
  const urduText = sent
    ? `ہم نے کوڈ ${'ta******ses@gmail.com'} پر بھیج دیا ہے۔`
    : 'اپنا ای میل درج کریں، اور نیا پاسورڈ بنانے کے لیے ریسٹ لنک پر کلک کریں۔';
  return {
    functions: {
      onPressForgotPassword,
      onChangeText,
      onPressLogin,
      onPressBack,
    },
    states: {
      email,
      sent,
      heading,
      subHeading,
      buttonText,
      urduText,
    },
  };
};
export default useForgotPasswordViewModel;
