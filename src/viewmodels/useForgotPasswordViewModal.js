import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {useSelector} from 'react-redux';
import {post} from '../api';
import endpoints from '../api/endpoints';
import {showToast} from '../utils';

const useForgotPasswordViewModel = () => {
  const {deviceId} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const navigation = useNavigation();
  const {
    checkForError,
    apiData: data,
    setterForApiData,
  } = useErrorHandlingHook({
    Id: '',
  });
  const onPressForgotPassword = async () => {
    try {
      const isAllowedToProceed = checkForError();
      if (isAllowedToProceed) {
        let apiData = {
          ID: data?.Id,
          UUID: deviceId,
          Type: '02',
        };
        setLoading(true);
        const res = await post(endpoints.account.generateOtp, apiData);
        if (res?.d?.Msg !== 'OK') {
          throw new Error(res?.d?.Msg);
        }
        navigation.replace('OtpVerification', {data: apiData, type: 'reset'});
      }
    } catch (e) {
      showToast({type: 'error', message: e?.message});
    } finally {
      setLoading(false);
    }
  };
  const onPressLogin = () => {
    navigation.navigate('Login');
  };
  const onPressBack = () => navigation.goBack();
  const heading = 'Forgot Password?';
  const subHeading = sent
    ? 'We’ve sent a code to your email'
    : 'Enter your email, and follow the reset link to create a new password.';
  const buttonText = 'Reset';
  const urduText = sent
    ? `ہم نے کوڈ ${'ta******ses@gmail.com'} پر بھیج دیا ہے۔`
    : 'اپنا ای میل درج کریں، اور نیا پاسورڈ بنانے کے لیے ریسٹ لنک پر کلک کریں۔';
  return {
    functions: {
      onPressForgotPassword,
      onPressLogin,
      onPressBack,
      setterForApiData,
    },
    states: {
      sent,
      heading,
      subHeading,
      buttonText,
      urduText,
      data,
      loading,
    },
  };
};
export default useForgotPasswordViewModel;
