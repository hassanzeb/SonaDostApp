import React from 'react';
import SplashView from '../../views/SplashView';
import useSplashViewModel from '../../viewmodels/useSplashViewModel';

const Splash = ({navigation}) => {
  const {functions} = useSplashViewModel({navigation});
  const {navigateToLogin} = functions;
  return <SplashView navigateToLogin={navigateToLogin} />;
};

export default Splash;
