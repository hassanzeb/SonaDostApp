import React from 'react';
import useOrderLast30DaysViewModel from '../../viewmodels/useOrderLast30DaysViewModel';
import OrderLast30DaysView from '../../views/OrderLast30DaysView';
import { IconButton } from '../../components';


const OrderLast30Days = () => {
  const {states, functions} = useOrderLast30DaysViewModel();
  const {data, loading} = states;
  const {getF1Details, toggleAccordion} = functions;

  return (
    <OrderLast30DaysView
      data={data}
      loading={loading}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default OrderLast30Days;
