import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {useSelector} from 'react-redux';

const useLoginViewModel = () => {
  const [payload, setPayload] = useState({});
  const {deviceId} = useSelector(state => state.auth);
  const navigation = useNavigation();
  const onPressLogin = () => navigation.navigate('Disclaimer');
  const onPressSignUp = () => navigation.navigate('Signup');
  const onPressForgotPassword = () => navigation.navigate('ForgotPassword');

  const heading = 'Login';
  const subHeading =
    'Please enter the dealer ID associated with your account to log in.';
  const urduText =
    'براہ کرم اپنے اکاؤنٹ سے وابستہ ڈیلر آئی ڈی درج کریں تاکہ آپ لاگ ان کر سکیں۔';
  const buttonText = 'Login';

  const onChangeText = (key, value) => setPayload({...payload, [key]: value});
  return {
    states: {
      deviceId,
      heading,
      subHeading,
      urduText,
      buttonText,
      payload,
    },
    functions: {
      onPressLogin,
      onPressSignUp,
      onPressForgotPassword,
      onChangeText,
    },
  };
};
export default useLoginViewModel;
