import React from 'react';
import PendingOrderDetailsView from '../../views/PendingOrderDetailsView';
import usePendingOrderDetailsViewModel from '../../viewmodels/usePendingOrderDetailsViewModel';

const PendingOrderDetails = () => {
  const { states, functions } = usePendingOrderDetailsViewModel();
  const { ordersData, expandedOrders } = states;
  const { toggleAccordion } = functions;

  return (
    <PendingOrderDetailsView
      ordersData={ordersData}
      expandedOrders={expandedOrders}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default PendingOrderDetails;
