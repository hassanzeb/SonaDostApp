import React from 'react';
import PendingOrderDetailsView from '../../views/PendingOrderDetailsView';
import usePendingOrderDetailsViewModel from '../../viewmodels/usePendingOrderDetailsViewModel';

const PendingOrderDetails = () => {
  const {states, functions} = usePendingOrderDetailsViewModel();
  const {ordersData} = states;
  const {pendingDetails} = functions;

  return (
    <PendingOrderDetailsView
      ordersData={ordersData}
      pendingDetails={pendingDetails}
    />
  );
};

export default PendingOrderDetails;
