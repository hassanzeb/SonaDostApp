import React from 'react';
import FfcView from '../../views/FfcView';
import useFfcViewModel from '../../viewmodels/useFfcViewModal';

const Ffc = () => {
  const {states, functions} = useFfcViewModel();
  const {data, tab} = states;
  const {toggleTab} = functions;

  return <FfcView data={data} tab={tab} toggleTab={toggleTab} />;
};

export default Ffc;
