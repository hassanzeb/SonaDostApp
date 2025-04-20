import React from 'react';
import FfcSopView from '../../views/FfcSop';
import useUrduTextViewModel from '../../viewmodels/useUrduTextViewModel';

const FfcSop = () => {
  const {functions} = useUrduTextViewModel();
  const {goBack} = functions;
  return <FfcSopView goBack={goBack} />;
};
export default FfcSop;
