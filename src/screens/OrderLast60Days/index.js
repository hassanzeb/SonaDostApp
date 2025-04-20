import React from 'react';
import useOrderLast60DaysViewModel from '../../viewmodels/useOrderLast60DaysViewModel';
import OrderLast60DaysView from '../../views/OrderLast60DaysView';

const OrderLast60Days = () => {
  const {states, functions} = useOrderLast60DaysViewModel();
  const {data, loading} = states;
  const {getF1Details, toggleAccordion, onPressLast60DaysOrderReport} =
    functions;

  return (
    <OrderLast60DaysView
      data={data}
      getF1Details={getF1Details}
      loading={loading}
      toggleAccordion={toggleAccordion}
      onPressLast60DaysOrderReport={onPressLast60DaysOrderReport}
    />
  );
};

export default OrderLast60Days;
