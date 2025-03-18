import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';

const useLoginViewModel = () => {
  const {deviceId} = useSelector(state => state.auth);
  const navigation = useNavigation();
  const onPressLogin = () => navigation.navigate('Disclaimer');
  const onPressSignUp = () => navigation.navigate('Signup');
  const onPressForgotPassword = () => navigation.navigate('ForgotPassword');
  return {
    states: {
      deviceId,
    },
    functions: {
      onPressLogin,
      onPressSignUp,
      onPressForgotPassword,
    },
  };
};
export default useLoginViewModel;
