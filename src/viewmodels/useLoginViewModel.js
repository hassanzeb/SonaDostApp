import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {setUser} from '../redux/authSlice';

const useLoginViewModel = () => {
  const {deviceId} = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {
    checkForError,
    apiData: data,
    setterForApiData,
  } = useErrorHandlingHook({
    dealerId: '',
    password: '',
  });

  const onPressLogin = async () => {
    try {
      const allowedToProceed = checkForError();
      if (allowedToProceed) {
        if (data?.dealerId == 'dealer@ffc.com' && data?.password == '123456') {
          dispatch(
            setUser({
              __metadata: {
                id: 'http://ffcportal.ffc.com.pk:8853/sap/opu/odata/sap/ZSDADEALVERIF_SRV/ZSDADealVerif(2040l)',
                uri: 'http://ffcportal.ffc.com.pk:8853/sap/opu/odata/sap/ZSDADEALVERIF_SRV/ZSDADealVerif(2040l)',
                type: 'ZSDADEALVERIF_SRV.ZSDADealVerifType',
              },
              TYPE: 'DEALER',
              ROWID: '2040',
              CUSTCODE: '1007983',
              SDIST: 'MUL',
              NAME: 'Kissan Khad Dealer',
              ADDR: 'BAHAWALPUR BY PASS CHOWK, MULTAN, DISTRICT MULTAN',
              UUID: '010cc6d23d09b124',
            }),
          );
          return;
        }
        if (data?.dealerId == 'sales@ffc.com' && data?.password == '123456') {
          dispatch(
            setUser({
              __metadata: {
                id: 'http://ffcportal.ffc.com.pk:8853/sap/opu/odata/sap/ZSDADEALVERIF_SRV/ZSDADealVerif(2040l)',
                uri: 'http://ffcportal.ffc.com.pk:8853/sap/opu/odata/sap/ZSDADEALVERIF_SRV/ZSDADealVerif(2040l)',
                type: 'ZSDADEALVERIF_SRV.ZSDADealVerifType',
              },
              TYPE: 'SALES',
              ROWID: '2040',
              CUSTCODE: '1007983',
              SDIST: 'MUL',
              NAME: 'Kissan Khad Dealer',
              ADDR: 'BAHAWALPUR BY PASS CHOWK, MULTAN, DISTRICT MULTAN',
              UUID: '010cc6d23d09b124',
            }),
          );
          return;
        }
      }
    } catch (e) {}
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
