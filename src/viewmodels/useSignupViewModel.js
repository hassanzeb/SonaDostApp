import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';

const useSignupViewModel = () => {
  const [payload, setPayload] = useState({});
  const navigation = useNavigation();
  const handleSubmit = () =>
    navigation.replace('OtpVerification', {type: 'signup'});
  const onPressBack = () => navigation.goBack();
  return {
    states: {
      payload,
    },
    functions: {
      setPayload,
      handleSubmit,
      onPressBack,
    },
  };
};

export default useSignupViewModel;
