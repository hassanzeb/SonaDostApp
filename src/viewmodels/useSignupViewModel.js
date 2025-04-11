import {useNavigation} from '@react-navigation/native';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {useDispatch, useSelector} from 'react-redux';
import {setErrorModal} from '../redux/generalSlice';
import {post} from '../api';
import endpoints from '../api/endpoints';
import {useState} from 'react';

const useSignupViewModel = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {deviceId} = useSelector(state => state.auth);
  const {
    checkForError,
    apiData: data,
    setterForApiData,
  } = useErrorHandlingHook({
    dealerId: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const handleSubmit = async () => {
    try {
      const allowedToProceed = checkForError();
      if (allowedToProceed) {
        let apiData = {
          ID: data?.dealerId,
          Password: data?.password,
          UUID: deviceId,
        };
        if (data?.password !== data?.confirmPassword) {
          throw new Error('Password & Confirm Password must be same');
        }
        setLoading(true);
        const res = await post(endpoints.account.signup, apiData);
        if (res?.d?.MSG !== 'FAILED') {
          navigation.replace('OtpVerification', {type: 'signup'});
          return;
        }
        throw new Error('Something went wrong, please try again');
      }
    } catch (e) {
      dispatch(setErrorModal({show: true, message: e?.message}));
    } finally {
      setLoading(false);
    }
  };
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
      heading,
      subHeading,
      urduText,
      buttonText,
      passwordValidationText,
      deviceId,
      data,
      loading,
    },
    functions: {
      handleSubmit,
      onPressBack,
      checkForError,
      setterForApiData,
    },
  };
};

export default useSignupViewModel;
