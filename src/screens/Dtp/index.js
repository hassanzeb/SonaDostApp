import React from 'react';
import useDtpViewModel from '../../viewmodels/useDtpViewModel';
import DtpView from '../../views/DtpView';

const Dtp = () => {
  const {states, functions} = useDtpViewModel();
  const {data, loading} = states;
  const {getF1Details, toggleAccordion} = functions;

  return (
    <DtpView
      data={data}
      loading={loading}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default Dtp;
