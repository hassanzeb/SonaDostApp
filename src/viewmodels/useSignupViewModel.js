import {useNavigation} from '@react-navigation/native';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {useDispatch, useSelector} from 'react-redux';
import {setErrorModal} from '../redux/generalSlice';
import {post} from '../api';
import endpoints from '../api/endpoints';
import {useState} from 'react';
import {showToast} from '../utils';
import Clipboard from '@react-native-clipboard/clipboard';

const useSignupViewModel = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [validPassword, setValidPassword] = useState(false);
  const {deviceId, deviceName} = useSelector(state => state.auth);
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
        if (validPassword) {
          throw new Error('Password does not meet requirement!!');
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
          showToast({type: 'error', message: res?.d?.Msg});
        }
      }
    } catch (e) {
      showToast({type: 'error', message: e?.message});
    } finally {
      setLoading(false);
    }
  };
  const onPressBack = () => navigation.goBack();

  const validatePassword = input => {
    const regex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    setValidPassword(!regex.test(input));
  };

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

  const copyToClipboard = () => {
    Clipboard.setString(deviceId);
    showToast({type: 'success', message: 'Device ID copied to clipboard'});
  };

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
      deviceName,
    },
    functions: {
      handleSubmit,
      onPressBack,
      checkForError,
      setterForApiData,
      onPressRole,
      validatePassword,
      copyToClipboard
    },
  };
};

export default useSignupViewModel;
