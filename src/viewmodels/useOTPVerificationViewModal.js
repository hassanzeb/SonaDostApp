import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {setErrorModal} from '../redux/generalSlice';
import {useDispatch} from 'react-redux';
import {showToast} from '../utils';
import {CLIENT} from '../../config';

const useOTPVerifcationViewModal = ({route}) => {
  const dispatch = useDispatch();
  const {type, data} = route?.params || {};
  const [code, setCode] = useState('');
  const [countdownId, setCountdownId] = useState(0);
  const [resendLoading, setResendLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [disableReset, setDisableReset] = useState(true);
  const navigation = useNavigation();

  const onPressResend = async () => {
    setCountdownId(prev => prev + 1);
    setDisableReset(true);
    try {
      let apiData = {
        ...data,
      };
      delete apiData.Password;
      setResendLoading(true);
      const _res = await get(
        endpoints.account.getSaleOfficerBasedOnId(data?.ID),
        {
          client: CLIENT,
          $format: 'json',
        },
      );
      if (_res?.d?.EMAIL) {
        apiData.Email = _res?.d?.EMAIL;
      }
      const res = await post(endpoints.account.generateOtp, apiData);
      console.log("Ress",res)
      if (res?.d?.Msg !== 'OK') {
        throw new Error(res?.d?.Msg);
      }
      showToast({type: 'success', message: 'Otp resent'});
    } catch (e) {
      dispatch(setErrorModal({show: true, message: e?.message}));
    } finally {
      setResendLoading(false);
    }
  };
  const onPressVerify = async () => {
    const apiData = {
      ID: data?.ID,
      Role: data?.Role,
      UUID: data?.UUID,
      Otp: code,
      Type: data?.Type,
    };
    let _apiData = {
      ID: data?.ID,
      Role: data?.Role,
      Password: data?.Password,
    };
    if (data?.Role == 'DEALER') {
      _apiData.UUID = data?.UUID;
    }
    try {
      if (!apiData?.Otp || apiData?.Otp?.length < 4) {
        throw new Error('Please Enter Otp');
      }
      setLoading(true);
      const res = await post(endpoints.account.generateOtp, apiData);
      if (res?.d?.Msg == 'OK') {
        if (type === 'reset') {
          navigation.replace('ResetPassword', {data});
          return;
        }
        console.log('_apiData12323121', _apiData);
        const _res = await post(endpoints.account.signup, _apiData);
        if (_res?.d?.MSG !== 'User Registered') {
          throw new Error(_res?.d?.MSG);
        }
        showToast({type: 'success', message: 'Signup successful!'});
        navigation.navigate('Login');
        return;
      }
      throw new Error(res?.d?.Msg);
    } catch (e) {
      console.log('EEE', e);
      dispatch(setErrorModal({show: true, message: e?.message}));
    } finally {
      setLoading(false);
    }
  };

  const onFillCode = async _code => setCode(_code);
  const onPressBack = () => navigation.goBack();
  const onComppleteTime = () => setDisableReset(false);

  return {
    states: {
      code,
      resendLoading,
      loading,
      countdownId,
      disableReset,
    },
    functions: {
      onPressResend,
      onPressVerify,
      onFillCode,
      onPressBack,
      onComppleteTime,
    },
  };
};

export default useOTPVerifcationViewModal;
