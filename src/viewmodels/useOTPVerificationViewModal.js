import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';

const useOTPVerifcationViewModal = ({route}) => {
  const {email, type} = route?.params || {};
  const [code, setCode] = useState('');
  const navigation = useNavigation();
  const onPressResend = () => {};
  const onPressVerify = () =>
    type === 'reset'
      ? navigation.replace('ResetPassword', {email})
      : navigation.navigate('Login');
  const onFillCode = text => setCode(text);
  // const onPressBack = () =>
  //   navigation.popTo(type === 'reset' ? 'ForgotPassword' : 'Signup');
  const onPressBack = () => navigation.goBack();

  return {
    states: {
      code,
    },
    functions: {
      onPressResend,
      onPressVerify,
      onFillCode,
      onPressBack,
    },
  };
};

export default useOTPVerifcationViewModal;
