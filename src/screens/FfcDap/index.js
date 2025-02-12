import React from 'react';
import FfcDapView from '../../views/FfcDapView';
import useUrduTextViewModel from '../../viewmodels/useUrduTextViewModel';

const FfcDap = () => {
  const {functions} = useUrduTextViewModel();
  const {goBack} = functions;
  return <FfcDapView goBack={goBack} />;
};
export default FfcDap;
