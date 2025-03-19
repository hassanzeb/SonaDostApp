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
    showSuccessModal,
    productsLoading,
  } = states;
  const {toggleAccordion, handleOrderDetail, handleCancelOrder, handleSubmit} =
    functions;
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
      handleSubmit={handleSubmit}
      showSuccessModal={showSuccessModal}
      productsLoading={productsLoading}
    />
  );
};

export default RequestOrder;
