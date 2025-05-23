import React from 'react';
import useOrderLast30DaysViewModel from '../../viewmodels/useOrderLast30DaysViewModel';
import OrderLast30DaysView from '../../views/OrderLast30DaysView';

const OrderLast30Days = () => {
  const {states, functions} = useOrderLast30DaysViewModel();
  const {data, loading, scrollViewRef} = states;
  const {getF1Details, toggleAccordion, onPressLast30DaysOrderReport, scrollToTop} =
    functions;

  return (
    <OrderLast30DaysView
      data={data}
      loading={loading}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
      onPressLast30DaysOrderReport={onPressLast30DaysOrderReport}
      scrollToTop={scrollToTop}
      scrollViewRef={scrollViewRef}
    />
  );
};

export default OrderLast30Days;
