import React from 'react';
import AboutAppView from '../../views/AboutAppView';
import useAboutAppViewModel from '../../viewmodels/useAboutAppViewMode';

const AboutApp = () => {
  const {states} = useAboutAppViewModel();
  const {deviceId} = states;
  return <AboutAppView deviceId={deviceId} />;
};
export default AboutApp;
