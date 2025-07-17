import React from 'react';
import CancelledOrderView from '../../views/CancelledOrderView';
import useCancelledOrderViewModel from '../../viewmodels/useCancelleOrderViewModel';

const CancelledOrder = () => {
  const {states, functions} = useCancelledOrderViewModel();
  const {data, loading} = states;
  const {getDetails, toggleAccordion} = functions;

  return (
    <CancelledOrderView
      data={data}
      loading={loading}
      getDetails={getDetails}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default CancelledOrder;
