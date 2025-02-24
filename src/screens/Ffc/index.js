import React from 'react';
import FfcView from '../../views/FfcView';
import useFfcViewModel from '../../viewmodels/useFfcViewModal';

const Ffc = () => {
  const {states, functions} = useFfcViewModel();
  const {data, tab, loading} = states;
  const {toggleTab} = functions;
  return (
    <FfcView data={data} tab={tab} loading={loading} toggleTab={toggleTab} />
  );
};

export default Ffc;
