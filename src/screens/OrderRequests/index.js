import React from 'react';
import OrderRequestsView from '../../views/OrderRequestsView';
import useOrderRequestViewModel from '../../viewmodels/useOrderRequestViewModel';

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
