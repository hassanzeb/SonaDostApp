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
    },
  };
};
export default useForgotPasswordViewModel;
