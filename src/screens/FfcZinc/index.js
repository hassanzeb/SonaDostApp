import React from 'react';
import FfcZincView from '../../views/FfcZincView';
import useUrduTextViewModel from '../../viewmodels/useUrduTextViewModel';

const FfcZinc = () => {
  const {functions} = useUrduTextViewModel();
  const {goBack} = functions;
  return <FfcZincView goBack={goBack} />;
};
export default FfcZinc;
