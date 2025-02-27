import React from 'react';
import useSalesOrderRequestViewModel from '../../viewmodels/useSalesOrderRequestViewModel';
import SalesOrderRequestView from '../../views/SalesOrderRequestView';

const SalesOrderRequest = ({navigation}) => {
  const {states, functions} = useSalesOrderRequestViewModel({navigation});
  const {data, filteredData, selectedStatus} = states;
  const {onPressOrderNow, setSelectedStatus} = functions;
  return (
    <SalesOrderRequestView
      data={data}
      filteredData={filteredData}
      setSelectedStatus={setSelectedStatus}
      selectedStatus={selectedStatus}
      onPressOrderNow={onPressOrderNow}
    />
  );
};

export default SalesOrderRequest;
