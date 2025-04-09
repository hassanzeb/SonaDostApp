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
    priceLoading,
    issuingStoreLoading,
    saleOrderLoading,
  } = states;
  const {
    toggleAccordion,
    handleOrderDetail,
    handleCancelOrder,
    handleSubmit,
    fetchOrderPrice,
    fetchIssingStores,
    resetIssuingStores,
  } = functions;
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
      priceLoading={priceLoading}
      fetchOrderPrice={fetchOrderPrice}
      fetchIssingStores={fetchIssingStores}
      issuingStoreLoading={issuingStoreLoading}
      saleOrderLoading={saleOrderLoading}
      resetIssuingStores={resetIssuingStores}
    />
  );
};

export default RequestOrder;
