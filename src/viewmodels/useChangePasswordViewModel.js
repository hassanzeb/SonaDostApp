/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useMemo, useState} from 'react';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {setErrorModal} from '../redux/generalSlice';
import {post} from '../api';
import endpoints from '../api/endpoints';
import {showToast} from '../utils';
import {setBiometrics} from '../redux/authSlice';
import {configData} from '../utils/config';

const useChangePasswordViewModel = () => {
  const navigation = useNavigation();
  const {user, biometrics} = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const [isPasswordValid, setValidPassword] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    checkForError,
    apiData: data,
    resetStates,
    setterForApiData,
  } = useErrorHandlingHook({
    password: configData.password,
    confirmPassword: configData.confirmPassword,
    oldPassword: configData.oldPassword,
  });

  useFocusEffect(
    useCallback(() => {
      return () => {
        resetStates();
      };
    }, []),
  );

  const onPressNo = () => setShowConfirmationModal(false);

  const onPressSubmit = () => {
    setShowConfirmationModal(true);
  };

  const passwordValidationText = useMemo(() => {
    return [
      'Minimum length of 8 characters, including upper and lower-case letters digits, and punctuation.',
      'Digits, and punctuation (e.g., !@#$%^&*()_+|~-=`{}[]:";\'<>?,./).',
      'Case sensitivity is mandatory.',
    ];
  }, []);
  const validatePassword = input => {
    const regex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    setValidPassword(!regex.test(input));
  };

  const handleSubmit = async () => {
    setShowConfirmationModal(false);
    try {
      const allowedToProceed = checkForError();
      if (allowedToProceed) {
        let apiData = {
          ID: user?.type === 'SALES' ? user?.PNO : user?.CUSTCODE,
          Password: data?.password,
        };

        if (data?.password !== data?.confirmPassword) {
          throw new Error('Password & Confirm Password must be same');
        }
        if (isPasswordValid) {
          throw new Error('Password does not meet requirement!!');
        }
        if (data?.oldPassword === data?.password) {
          throw new Error('New Password must be different from Old Password');
        }
        if (biometrics?.password !== data?.oldPassword) {
          throw new Error('Incorrect Old Passowrd');
        }
        setLoading(true);
        const res = await post(endpoints.account.changePassword, apiData);
        if (res?.d?.Msg === 'Password Changed') {
          dispatch(setBiometrics({...biometrics, password: data?.password}));
          resetStates();
          showToast({type: 'success', message: 'Password Changed'});
          navigation.goBack();
        }
      }
    } catch (e) {
      dispatch(setErrorModal({show: true, message: e?.message}));
    } finally {
      setLoading(false);
    }
  };

  return {
    functions: {
      validatePassword,
      setterForApiData,
      handleSubmit,
      onPressSubmit,
      onPressNo,
    },
    states: {
      isPasswordValid,
      data,
      passwordValidationText,
      loading,
      showConfirmationModal,
    },
  };
};
export default useChangePasswordViewModel;
