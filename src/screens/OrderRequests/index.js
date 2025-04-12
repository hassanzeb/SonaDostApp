import React from 'react';
import useOrderRequestViewModel from '../../viewmodels/useNewRequestSummaryViewModel';
import OrderRequestsView from '../../views/OrderRequestsView';

const OrderRequests = ({route}) => {
  const {status} = route?.params || {};
  const {states} = useOrderRequestViewModel({route});
  const {data, loading} = states;
  return <OrderRequestsView status={status} loading={loading} data={data} />;
};

export default OrderRequests;
