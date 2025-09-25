import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {useDispatch, useSelector} from 'react-redux';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {setErrorModal} from '../redux/generalSlice';
import {CLIENT} from '../../config';

const useForgotPasswordViewModel = () => {
  const dispatch = useDispatch();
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
        const _res = await get(
          endpoints.account.getSaleOfficerBasedOnId(apiData?.ID),
          {client: CLIENT, $format: 'json'},
        );
        console.log(_res);
        if (_res?.d) {
          apiData.Email = _res?.d?.EMAIL;
        }
        console.log('apiData', apiData);
        const res = await post(endpoints.account.generateOtp, apiData);
        if (!res?.d?.Msg?.includes('OK')) {
          throw new Error(res?.d?.Msg);
        }
        navigation.replace('OtpVerification', {data: apiData, type: 'reset'});
      }
    } catch (e) {
      dispatch(
        setErrorModal({
          show: true,
          message: e?.message,
        }),
      );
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
    : 'Enter your ID, and follow the reset link to create a new password.';
  const buttonText = 'Reset';
  const urduText = sent
    ? `ہم نے کوڈ ${'ta******ses@gmail.com'} پر بھیج دیا ہے۔`
    : 'اپنا آئی ڈی درج کریں، اور نیا پاسورڈ بنانے کے لیے ریسٹ لنک پر کلک کریں۔';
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
