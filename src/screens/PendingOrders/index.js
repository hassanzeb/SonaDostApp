import React from 'react';
import PendingOrdersView from '../../views/PendingOrdersView';
import usePendingOrdersViewModel from '../../viewmodels/usePendingOrdersViewModel';

const PendingOrders = ({navigation}) => {
  const {states, functions} = usePendingOrdersViewModel({navigation});
  const {headers, data, loading, chartData} = states;
  const {onPressEyeIcon, getSum} = functions;

  return (
    <PendingOrdersView
      onPressEyeIcon={onPressEyeIcon}
      headers={headers}
      data={data}
      loading={loading}
      getSum={getSum}
      chartData={chartData}
    />
  );
};

export default PendingOrders;
