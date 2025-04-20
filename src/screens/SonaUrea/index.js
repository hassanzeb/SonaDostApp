import React from 'react';
import SonaUreaView from '../../views/SonaUreaView';
import useUrduTextViewModel from '../../viewmodels/useUrduTextViewModel';

const SonaUrea = () => {
  const {functions} = useUrduTextViewModel();
  const {goBack} = functions;
  return <SonaUreaView goBack={goBack} />;
};
export default SonaUrea;
