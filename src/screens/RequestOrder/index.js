import React from 'react';
import RequestOrderView from '../../views/RequestOrderView';
import useRequestOrderModel from '../../viewmodels/useRequestOrderModel';

const RequestOrder = ({navigation}) => {
  const {states, functions} = useRequestOrderModel({navigation});
  const {
    orderDetails,
    expandedOrder,
    currentStep,
    products,
    transportModes,
    issuingStore,
    locations,
  } = states;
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
      transportModes={transportModes}
      issuingStore={issuingStore}
      locations={locations}
    />
  );
};

export default RequestOrder;
