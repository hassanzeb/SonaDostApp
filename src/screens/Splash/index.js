import React from 'react';
import SplashView from '../../views/SplashView';
import useSplashViewModel from '../../viewmodels/useSplashViewModel';

const Splash = ({navigation}) => {
  const {functions, states} = useSplashViewModel({navigation});
  const {navigateToLogin, onLoadVideo} = functions;
  const {videoLoading} = states;
  return (
    <SplashView
      videoLoading={videoLoading}
      onLoadVideo={onLoadVideo}
      navigateToLogin={navigateToLogin}
    />
  );
};

export default Splash;
