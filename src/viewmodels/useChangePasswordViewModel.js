/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useMemo, useState} from 'react';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {setErrorModal} from '../redux/generalSlice';
import {post} from '../api';
import endpoints from '../api/endpoints';
import {showToast} from '../utils';

const useChangePasswordViewModel = () => {
  const navigation = useNavigation();
  const {user} = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const [isPasswordValid, setValidPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    checkForError,
    apiData: data,
    resetStates,
    setterForApiData,
  } = useErrorHandlingHook({
    password: '',
    confirmPassword: '',
  });

  useFocusEffect(
    useCallback(() => {
      return () => {
        resetStates();
      };
    }, []),
  );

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
        setLoading(true);
        const res = await post(endpoints.account.changePassword, apiData);
        if (res?.d?.Msg === 'Password Changed') {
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
    },
    states: {
      isPasswordValid,
      data,
      passwordValidationText,
      loading,
    },
  };
};
export default useChangePasswordViewModel;
