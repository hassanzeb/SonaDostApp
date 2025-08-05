import {useState} from 'react';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {post} from '../api';
import endpoints from '../api/endpoints';
import {useDispatch, useSelector} from 'react-redux';
import {showToast} from '../utils';
import {setErrorModal} from '../redux/generalSlice';
import {signupData} from '../utils/config';

const useResetPasswordViewModal = ({navigation, route}) => {
  const dispatch = useDispatch();
  const {deviceId} = useSelector(state => state.auth);
  const [validPassword, setValidPassword] = useState(false);
  const {data: _data} = route?.params || {};
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const {
    checkForError,
    apiData: data,
    setterForApiData,
  } = useErrorHandlingHook({
    password: signupData.password,
    confirmPassword: signupData.confirmPassword,
  });
  const onPressReset = async () => {
    try {
      let apiData = {
        ID: _data?.ID,
        UUID: deviceId,
        Password: data?.password,
        Key: 'FP',
      };
      const isAllowedToProceed = checkForError();
      if (isAllowedToProceed) {
        if (data?.password !== data?.confirmPassword) {
          throw new Error('Password & Confirm Password should be same');
        }
        if (validPassword) {
          throw new Error('Password does not meet requirement!!');
        }
        setLoading(true);
        const res = await post(endpoints.account.signup, apiData);
        if (res?.d?.MSG !== 'Password Updated') {
          throw new Error(res?.d?.MSG);
        }
        navigation.replace('Login');
        showToast({type: 'success', message: 'Password Reset'});
      }
    } catch (e) {
      dispatch(setErrorModal({show: true, message: e?.message}));
    } finally {
      setLoading(false);
    }
  };
  const closeModal = () => {
    setShowModal(false);
    navigation.navigate('Login');
  };
  const onPressBack = () => navigation.goBack();
  const heading = 'Reset Password';
  const subHeading =
    'Your new password must be unique from those previously used.';
  const urduText =
    'آپ کا نیا پاسورڈ پچھلے استعمال شدہ پاسورڈز سے منفرد ہونا چاہیے۔';
  const buttonText = 'Reset Password';

  const passwordValidationText = [
    'Minimum length of 8 characters, including upper and lower-case letters digits, and punctuation.',
    'Digits, and punctuation (e.g., !@#$%^&*()_+|~-=`{}[]:";\'<>?,./).',
    'Case sensitivity is mandatory.',
  ];

  const validatePassword = input => {
    const regex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    setValidPassword(!regex.test(input));
  };

  return {
    states: {
      showModal,
      heading,
      subHeading,
      urduText,
      buttonText,
      data,
      loading,
      passwordValidationText,
    },
    functions: {
      onPressReset,
      closeModal,
      onPressBack,
      setterForApiData,
      validatePassword,
    },
  };
};

export default useResetPasswordViewModal;
