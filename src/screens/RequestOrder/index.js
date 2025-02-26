import React from 'react';
import RequestOrderView from '../../views/RequestOrderView';
import useRequestOrderModel from '../../viewmodels/useRequestOrderModel';

const RequestOrder = () => {
  const {states, functions} = useRequestOrderModel();
  const {orderDetails, expandedOrder, currentStep, products} = states;
  const {toggleAccordion, handleOrderDetail, handleCancelOrder} = functions;
  return (
    <RequestOrderView
      orderDetails={orderDetails}
      expandedOrder={expandedOrder}
      currentStep={currentStep}
      products={products}
      toggleAccordion={toggleAccordion}
      handleOrderDetail={handleOrderDetail}
      handleCancelOrder={handleCancelOrder}
    />
  );
};

export default RequestOrder;
