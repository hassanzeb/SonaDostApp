import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';

const useSignupViewModel = () => {
  const [payload, setPayload] = useState({});
  const navigation = useNavigation();
  const handleSubmit = () =>
    navigation.replace('OtpVerification', {type: 'signup'});
  const onPressBack = () => navigation.goBack();

  const heading = 'Signup';
  const subHeading =
    'Please enter the email associated with your account to get started.';
  const urduText =
    'براہ کرم اپنا ڈیلر آئی ڈی درج کریں اور اپنے اکاؤنٹ تک رسائی کے لیے ایک محفوظ پاس ورڈ بنائیں۔';
  const buttonText = 'Next';
  const passwordValidationText = [
    'Minimum length of 8 characters, including upper and lower-case letters digits, and punctuation.',
    'Digits, and punctuation (e.g., !@#$%^&*()_+|~-=`{}[]:";\'<>?,./).',
    'Case sensitivity is mandatory.',
  ];
  return {
    states: {
      payload,
      heading,
      subHeading,
      urduText,
      buttonText,
      passwordValidationText,
    },
    functions: {
      setPayload,
      handleSubmit,
      onPressBack,
    },
  };
};

export default useSignupViewModel;
