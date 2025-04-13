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
  const [selectedRole, setSelectedRole] = useState('dealer');
  const {
    checkForError,
    apiData: data,
    resetStates,
    setterForApiData,
  } = useErrorHandlingHook({
    id: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);

  const onPressRole = role => {
    setSelectedRole(role);
    resetStates();
  };
  const handleSubmit = async () => {
    try {
      const allowedToProceed = checkForError();
      if (allowedToProceed) {
        let apiData = {
          ID: data?.id,
          Role: selectedRole === 'dealer' ? 'DEALER' : 'SALES_OFFICER',
          UUID: deviceId,
          Type: '01',
        };
        if (selectedRole !== 'dealer') {
          delete apiData.UUID;
        }
        if (data?.password !== data?.confirmPassword) {
          throw new Error('Password & Confirm Password must be same');
        }
        setLoading(true);
        const res = await post(endpoints.account.generateOtp, apiData);
        if (res?.d?.Msg === 'OK') {
          let _valuesToSend = {
            ID: data?.id,
            Role: selectedRole === 'dealer' ? 'DEALER' : 'SALES_OFFICER',
            UUID: deviceId,
            Type: '01',
            Password: data?.password,
          };
          if (selectedRole !== 'dealer') {
            delete _valuesToSend.UUID;
          }
          navigation.replace('OtpVerification', {
            type: 'signup',
            data: _valuesToSend,
          });
        } else {
          dispatch(setErrorModal({show: true, message: res?.d?.Msg}));
        }
      }
    } catch (e) {
      console.log('E,e', e);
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
      selectedRole,
    },
    functions: {
      handleSubmit,
      onPressBack,
      checkForError,
      setterForApiData,
      onPressRole,
    },
  };
};

export default useSignupViewModel;
