import React from 'react';
import FfcMopView from '../../views/FfcMopView';
import useUrduTextViewModel from '../../viewmodels/useUrduTextViewModel';

const FfcMop = () => {
  const {functions} = useUrduTextViewModel();
  const {goBack} = functions;
  return <FfcMopView goBack={goBack} />;
};
export default FfcMop;
