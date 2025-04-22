import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {useState} from 'react';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {CLIENT} from '../../config';
import {setBiometrics, setUser} from '../redux/authSlice';
import ReactNativeBiometrics from 'react-native-biometrics';
import {setErrorModal} from '../redux/generalSlice';

const useLoginViewModel = () => {
  const dispatch = useDispatch();
  const {deviceId, biometrics} = useSelector(state => state.auth);
  const [showBiometriModal, setShowBiometricIssueModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const {
    checkForError,
    setterForApiData,
    apiData: data,
  } = useErrorHandlingHook({
    Id: '',
    password: '',
  });

  const onPressToucdId = async () => {
    try {
      const rnBiometrics = new ReactNativeBiometrics({
        allowDeviceCredentials: true,
      });
      const {available} = await rnBiometrics.isSensorAvailable();
      if (available) {
        let {keysExist} = await rnBiometrics.biometricKeysExist();
        if (!keysExist) {
          throw new Error('Please login and enable biometric login first!');
        }
        const {success} = await rnBiometrics.createSignature({
          promptMessage: 'Biometric Login',
          payload: biometrics ? String(biometrics) : null,
        });
        if (success) {
          let apiData = {
            Id: biometrics?.id,
            UUID: deviceId,
            Pass: biometrics?.password,
          };
          await onPressLogin(apiData);
        }
      } else {
        throw new Error('Biometric not available!');
      }
    } catch (e) {
      dispatch(setErrorModal({show: true, message: e?.message}));
    }
  };

  const onPressLogin = async (dataFromBiometric, saveCredentials = true) => {
    try {
      const allowedToProceed = dataFromBiometric ? true : checkForError();
      if (allowedToProceed) {
        let apiData = {
          Id: data?.Id && data?.Id?.trim(),
          UUID: deviceId,
          Pass: data?.password && data?.password?.trim(),
        };
        setLoading(true);
        const res = await post(
          endpoints.account.login,
          dataFromBiometric ? dataFromBiometric : apiData,
        );
        if (res?.d?.Msg !== 'OK') {
          throw new Error(res?.d?.Msg);
        }
        if (
          biometrics?.password &&
          biometrics?.id &&
          biometrics?.isBiometric &&
          saveCredentials
        ) {
          if (
            apiData?.Pass !== biometrics?.password ||
            apiData?.Id !== biometrics?.id
          ) {
            setShowBiometricIssueModal(true);
            return;
          }
        }
        if (saveCredentials) {
          dispatch(
            setBiometrics({
              id: dataFromBiometric ? dataFromBiometric?.Id : apiData?.Id,
              password: dataFromBiometric
                ? dataFromBiometric?.Pass
                : apiData?.Pass,
              type: res?.d?.Key === '01' ? 'DEALER' : 'SALES',
            }),
          );
        }
        if (res?.d?.Key == '01') {
          let _apiData = {
            'sap-client': CLIENT,
            $filter: `UUID eq '${deviceId}'`,
            $format: 'json',
          };
          const _res = await get(endpoints.account.verifyDealer, _apiData);
          if (_res?.d?.results?.length > 0) {
            // dispatch(
            //   setUser({
            //     type: 'DEALER',
            //     __metadata: {
            //       id: 'http://ffcportal.ffc.com.pk:8853/sap/opu/odata/sap/ZSDADEALVERIF_SRV/ZSDADealVerif(2047l)',
            //       uri: 'http://ffcportal.ffc.com.pk:8853/sap/opu/odata/sap/ZSDADEALVERIF_SRV/ZSDADealVerif(2047l)',
            //       type: 'ZSDADEALVERIF_SRV.ZSDADealVerifType',
            //     },
            //     ROWID: '2047',
            //     TYPE: 'DEALER',
            //     CUSTCODE: '1000096',
            //     SDIST: 'MUL',
            //     NAME: 'Kissan Khad Dealer',
            //     ADDR: 'BAHAWALPUR BY PASS CHOWK, MULTAN, DISTRICT MULTAN',
            //     UUID: '010cc6d23d09b124',
            //   }),
            // );
            dispatch(setUser({..._res?.d?.results[0], type: 'DEALER'}));
            return;
          }
          throw new Error('Dealer Not Available');
        } else if (res?.d?.Key == '02') {
          const saleOfficerResponce = await get(
            endpoints.account.getSaleOfficerBasedOnId(
              dataFromBiometric ? dataFromBiometric?.Id : apiData?.Id,
            ),
            {client: CLIENT, $format: 'json'},
          );
          if (saleOfficerResponce?.d) {
            dispatch(
              setUser({
                ...saleOfficerResponce?.d,
                type: 'SALES',
                SalesGroup: saleOfficerResponce?.d?.DIST,
              }),
            );
          } else {
            throw new Error('Salesofficer Not found');
          }
          // dispatch(
          //   setUser({
          //     ...res?.d,
          //     type: 'SALES',
          //     SalesGroup: 'GUJ',
          //     NAME: res?.d?.FirstName,
          //   }),
          // );
        }
      }
    } catch (e) {
      console.log('E', e);
      dispatch(setErrorModal({show: true, message: e?.message}));
    } finally {
      setLoading(false);
    }
  };

  const onPressYes = () => {
    onPressLogin(
      {
        Id: biometrics?.id,
        UUID: deviceId,
        Pass: biometrics?.password,
      },
      false,
    );
    setShowBiometricIssueModal(false);
    dispatch(
      setBiometrics({
        id: null,
        password: null,
        type: null,
        isBiometric: false,
      }),
    );
  };

  const onPressNo = () => setShowBiometricIssueModal(false);

  const onPressSignUp = () => navigation.navigate('Signup');
  const onPressForgotPassword = () => navigation.navigate('ForgotPassword');

  const heading = 'Login';
  const subHeading =
    'Please enter the ID associated with your account to log in.';
  const urduText =
    'براہ کرم اپنے اکاؤنٹ سے وابستہ آئی ڈی درج کریں تاکہ آپ لاگ ان کر سکیں۔';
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
      showBiometriModal,
    },
    functions: {
      onPressLogin,
      onPressSignUp,
      onPressForgotPassword,
      setterForApiData,
      onPressToucdId,
      onPressYes,
      onPressNo,
    },
  };
};
export default useLoginViewModel;
