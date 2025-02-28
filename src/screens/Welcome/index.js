import React from 'react';
import WelcomeView from '../../views/WelcomeView';
import useWelcomeViewModel from '../../viewmodels/useWelcomeViewModel';

const Welcome = () => {
  const {functions, states} = useWelcomeViewModel();
  const {onPressLogin} = functions;
  const {deviceId} = states;
  return <WelcomeView deviceId={deviceId} onPressLogin={onPressLogin} />;
};

export default Welcome;
