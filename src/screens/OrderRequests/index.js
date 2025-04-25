import React from 'react';
import OrderRequestsView from '../../views/OrderRequestsView';
import useOrderRequestViewModel from '../../viewmodels/useOrderRequestViewModel';

const OrderRequests = ({route, navigation}) => {
  const {status} = route?.params || {};
  const {states, functions} = useOrderRequestViewModel({route, navigation});
  const {data, loading, search, filterData} = states;
  const {onPressView, setSearch} = functions;
  return (
    <OrderRequestsView
      onPressView={onPressView}
      status={status}
      loading={loading}
      search={search}
      setSearch={setSearch}
      data={data}
      filterData={filterData}
    />
  );
};

export default OrderRequests;
