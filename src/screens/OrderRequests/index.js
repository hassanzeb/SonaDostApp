import React from 'react';
import useOrderRequestViewModel from '../../viewmodels/useNewRequestSummaryViewModel';
import OrderRequestsView from '../../views/OrderRequestsView';

const OrderRequests = ({route, navigation}) => {
  const {status} = route?.params || {};
  const {states, functions} = useOrderRequestViewModel({route, navigation});
  const {data, loading} = states;
  const {onPressView} = functions;
  return (
    <OrderRequestsView
      onPressView={onPressView}
      status={status}
      loading={loading}
      data={data}
    />
  );
};

export default OrderRequests;
