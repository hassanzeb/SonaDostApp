import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';

const useWelcomeViewModel = () => {
  const {deviceId} = useSelector(state => state.auth);
  const navigation = useNavigation();
  const onPressLogin = () => navigation.navigate('Disclaimer');
  return {
    states: {
      deviceId,
    },
    functions: {
      onPressLogin,
    },
  };
};
export default useWelcomeViewModel;
