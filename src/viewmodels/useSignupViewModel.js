import {useFocusEffect, useNavigation} from '@react-navigation/native';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {useDispatch, useSelector} from 'react-redux';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useCallback, useState} from 'react';
import {showToast} from '../utils';
import Clipboard from '@react-native-clipboard/clipboard';
import {setErrorModal} from '../redux/generalSlice';
import {CLIENT} from '../../config';
import {configData} from '../utils/config';

const useSignupViewModel = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [validPassword, setValidPassword] = useState(false);
  const {deviceId, deviceName} = useSelector(state => state.auth);
  const [selectedRole, setSelectedRole] = useState('dealer');
  const [dealerVerifyLoading, setDealerVerifyLoading] = useState(false);
  const [isDealerExistOnThisDevice, setIsDealerExistOnThisDevice] =
    useState(false);
  const {
    checkForError,
    apiData: data,
    resetStates,
    setterForApiData,
  } = useErrorHandlingHook({
    id: configData.id,
    password: configData.password,
    confirmPassword: configData.confirmPassword,
  });
  const [loading, setLoading] = useState(false);

  const onPressRole = role => {
    setSelectedRole(role);
    resetStates();
  };

  const checkIfUUIDExist = async () => {
    let _apiData = {
      'sap-client': CLIENT,
      $filter: `UUID eq '${deviceId}'`,
      $format: 'json',
    };
    console.log(_apiData);
    setDealerVerifyLoading(true);
    try {
      const res = await get(endpoints.account.verifyDealer, _apiData);
      console.log('REssss', res);
      setDealerVerifyLoading(false);
      if (res?.d?.results?.length > 0) {
        setIsDealerExistOnThisDevice(true);
      } else {
        setIsDealerExistOnThisDevice(false);
      }
    } catch (e) {
      setDealerVerifyLoading(false);
      console.log('Error', e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (selectedRole == 'dealer') {
        checkIfUUIDExist();
      }
    }, [selectedRole]),
  );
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

        if (data?.password !== data?.confirmPassword) {
          throw new Error('Password & Confirm Password must be same');
        }
        if (validPassword) {
          throw new Error('Password does not meet requirement!!');
        }
        setLoading(true);
        if (selectedRole !== 'dealer') {
          delete apiData.UUID;
          const _res = await get(
            endpoints.account.getSaleOfficerBasedOnId(apiData?.ID),
            {
              client: CLIENT,
              $format: 'json',
            },
          );
          if (_res?.d) {
            apiData.Email = _res?.d?.EMAIL;
          } else {
            throw new Error('User not found');
          }
        }
        const res = await post(endpoints.account.generateOtp, apiData);
        if (res?.d?.Msg?.includes('OK')) {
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
      dispatch(setErrorModal({show: true, message: e?.message}));
    } finally {
      setLoading(false);
    }
  };
  const onPressBack = () => navigation.goBack();

  const copyToClipboard = () => {
    Clipboard.setString(deviceId);
    showToast({type: 'success', message: 'Device ID copied to clipboard'});
  };

  const validatePassword = input => {
    const regex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    setValidPassword(!regex.test(input));
  };

  const heading = 'Signup';
  const subHeading =
    selectedRole === 'dealer'
      ? 'Please enter your ID associated with your account to get started'
      : 'Please enter your P.No to get started.';

  const urduText =
    selectedRole == 'dealer'
      ? 'براہ کرم اپنا  آئی ڈی درج کریں اور اپنے اکاؤنٹ تک رسائی کے لیے ایک محفوظ پاس ورڈ بنائیں۔'
      : '';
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
      deviceName,
      dealerVerifyLoading,
      isDealerExistOnThisDevice,
    },
    functions: {
      handleSubmit,
      onPressBack,
      checkForError,
      setterForApiData,
      onPressRole,
      validatePassword,
      copyToClipboard,
    },
  };
};

export default useSignupViewModel;
