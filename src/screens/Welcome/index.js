import React from 'react';
import WelcomeView from '../../views/WelcomeView';
import useWelcomeViewModel from '../../viewmodels/useWelcomeViewModel';

const Welcome = () => {
  const {functions} = useWelcomeViewModel();
  const {onPressLogin} = functions;
  return <WelcomeView onPressLogin={onPressLogin} />;
};

export default Welcome;
