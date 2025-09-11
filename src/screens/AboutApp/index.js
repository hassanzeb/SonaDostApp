import React from 'react';
import AboutAppView from '../../views/AboutAppView';
import useAboutAppViewModel from '../../viewmodels/useAboutAppViewMode';

const AboutApp = () => {
  const {states} = useAboutAppViewModel();
  const {deviceId, version} = states;
  return <AboutAppView version={version} deviceId={deviceId} />;
};
export default AboutApp;
