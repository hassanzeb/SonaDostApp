import React from 'react';
import PendingOrdersView from '../../views/PendingOrdersView';
import usePendingOrdersViewModel from '../../viewmodels/usePendingOrdersViewModel';

const PendingOrders = () => {
  const {states} = usePendingOrdersViewModel();
  const {headers, ordersData} = states;

  return <PendingOrdersView headers={headers} ordersData={ordersData} />;
};

export default PendingOrders;
