import {useDispatch} from 'react-redux';
import {setShowSplash} from '../redux/authSlice';

const useSplashViewModel = ({navigation}) => {
  const dispatch = useDispatch();

  const navigateToLogin = () => {
    dispatch(setShowSplash(false));
    navigation.replace('Login');
  };

  return {
    functions: {
      navigateToLogin,
    },
  };
};
export default useSplashViewModel;
