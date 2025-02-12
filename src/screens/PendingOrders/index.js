import React from 'react';
import PendingOrdersView from '../../views/PendingOrdersView';
import usePendingOrdersViewModel from '../../viewmodels/usePendingOrdersViewModel';

const PendingOrders = ({navigation}) => {
  const {states, functions} = usePendingOrdersViewModel({navigation});
  const {headers, ordersData} = states;
  const {onPressEyeIcon} = functions;

  return (
    <PendingOrdersView
      onPressEyeIcon={onPressEyeIcon}
      headers={headers}
      ordersData={ordersData}
    />
  );
};

export default PendingOrders;
