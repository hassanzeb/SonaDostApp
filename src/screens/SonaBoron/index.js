import React from 'react';
import SonaBoronView from '../../views/SonaBoronView';
import useUrduTextViewModel from '../../viewmodels/useUrduTextViewModel';

const SonaBoron = () => {
  const {functions} = useUrduTextViewModel();
  const {goBack} = functions;
  return <SonaBoronView goBack={goBack} />;
};
export default SonaBoron;
