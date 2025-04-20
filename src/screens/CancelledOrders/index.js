import React from 'react';
import CancelledOrderView from '../../views/CancelledOrderView';
import useCancelledOrderViewModel from '../../viewmodels/useCancelleOrderViewModel';

const CancelledOrder = () => {
  const {states, functions} = useCancelledOrderViewModel();
  const {data} = states;
  const {getDetails, toggleAccordion} = functions;

  return (
    <CancelledOrderView
      data={data}
      getDetails={getDetails}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default CancelledOrder;
