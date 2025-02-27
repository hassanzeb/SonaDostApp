import React from 'react';
import useOrderSummaryViewModel from '../../viewmodels/useOrderSummaryViewModel';
import OrderSummaryView from '../../views/OrderSummaryView';

const OrderSummary = () => {
  const {states, functions} = useOrderSummaryViewModel();
  const {fiData, orderDetails} = states;
  const {toggleAccordion, fiDetails} = functions;

  return (
    <OrderSummaryView
      orderDetails={orderDetails}
      toggleAccordion={toggleAccordion}
      fiData={fiData}
      fiDetails={fiDetails}
    />
  );
};

export default OrderSummary;
