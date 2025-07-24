import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {setShowSplash} from '../redux/authSlice';

const useSplashViewModel = ({navigation}) => {
  const dispatch = useDispatch();
  const [videoLoading, setVideoLoaded] = useState(false);

  const navigateToLogin = () => {
    dispatch(setShowSplash(false));
    navigation.replace('Login');
  };
  const onLoadVideo = value => setVideoLoaded(value);

  return {
    functions: {
      navigateToLogin,
      onLoadVideo,
    },
    states: {
      videoLoading,
    },
  };
};
export default useSplashViewModel;
