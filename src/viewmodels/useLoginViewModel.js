import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {useState} from 'react';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {showToast} from '../utils';
import {CLIENT} from '../../config';
import {setUser} from '../redux/authSlice';

const useLoginViewModel = () => {
  const dispatch = useDispatch();
  const {deviceId} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const {
    checkForError,
    apiData: data,
    setterForApiData,
  } = useErrorHandlingHook({
    Id: '',
    password: '',
  });

  const onPressLogin = async () => {
    try {
      const allowedToProceed = checkForError();
      if (allowedToProceed) {
        let apiData = {
          Id: data?.Id?.trim(),
          UUID: deviceId,
          Pass: data?.password?.trim(),
        };
        setLoading(true);
        const res = await post(endpoints.account.login, apiData);
        if (res?.d?.Msg !== 'OK') {
          throw new Error(res?.d?.Msg);
        }
        if (res?.d?.FirstName === '' && res?.d?.Lastname === '') {
          let _apiData = {
            'sap-client': CLIENT,
            $filter: `UUID eq '${deviceId}'`,
            $format: 'json',
          };
          const _res = await get(endpoints.account.verifyDealer, _apiData);
          if (_res?.d?.results?.length > 0) {
            dispatch(setUser({..._res?.d?.results[0], type: 'DEALER'}));
            return;
          }
          // dispatch(
          //   setUser({
          //     __metadata: {
          //       id: 'http://ffcportal.ffc.com.pk:8853/sap/opu/odata/sap/ZSDADEALVERIF_SRV/ZSDADealVerif(2047l)',
          //       uri: 'http://ffcportal.ffc.com.pk:8853/sap/opu/odata/sap/ZSDADEALVERIF_SRV/ZSDADealVerif(2047l)',
          //       type: 'ZSDADEALVERIF_SRV.ZSDADealVerifType',
          //     },
          //     ROWID: '2047',
          //     TYPE: 'DEALER',
          //     CUSTCODE: '1007983',
          //     SDIST: 'MUL',
          //     NAME: 'Kissan Khad Dealer',
          //     ADDR: 'BAHAWALPUR BY PASS CHOWK, MULTAN, DISTRICT MULTAN',
          //     UUID: '010cc6d23d09b124',
          //   }),
          // );
          throw new Error('Dealer Not Available');
        } else if (res?.d?.FirstName || res?.d?.Lastname) {
          dispatch(setUser({...res?.d, type: 'SALES'}));
        }
      }
    } catch (e) {
      console.log('E', e);
      showToast({type: 'error', message: e?.message});
    } finally {
      setLoading(false);
    }
  };
  const onPressSignUp = () => navigation.navigate('Signup');
  const onPressForgotPassword = () => navigation.navigate('ForgotPassword');

  const heading = 'Login';
  const subHeading =
    'Please enter the dealer ID associated with your account to log in.';
  const urduText =
    'براہ کرم اپنے اکاؤنٹ سے وابستہ ڈیلر آئی ڈی درج کریں تاکہ آپ لاگ ان کر سکیں۔';
  const buttonText = 'Login';

  return {
    states: {
      deviceId,
      heading,
      subHeading,
      urduText,
      buttonText,
      data,
      loading,
    },
    functions: {
      onPressLogin,
      onPressSignUp,
      onPressForgotPassword,
      setterForApiData,
    },
  };
};
export default useLoginViewModel;
