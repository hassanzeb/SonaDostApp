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
    issuingStore,
    locations,
    showSuccessModal,
    productsLoading,
    priceLoading,
    issuingStoreLoading,
    saleOrderLoading,
    scrollViewRef,
    orderResponce,
    tempData,
    showNavButton,
    paymentTerms,
    paymentTermLoading,
    transportModes,
    trasnportModeLoading,
    search,
    filterData,
  } = states;
  const {
    toggleAccordion,
    handleOrderDetail,
    handleCancelOrder,
    handleSubmit,
    fetchOrderPrice,
    fetchIssingStores,
    resetIssuingStores,
    scrollToTop,
    closeModal,
    handleNext,
    setTempData,
    fetchPaymentTerms,
    resetTempData,
    returnProductImage,
    setSearch,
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
      scrollViewRef={scrollViewRef}
      scrollToTop={scrollToTop}
      orderResponce={orderResponce}
      closeModal={closeModal}
      handleNext={handleNext}
      setTempData={setTempData}
      tempData={tempData}
      showNavButton={showNavButton}
      paymentTerms={paymentTerms}
      fetchPaymentTerms={fetchPaymentTerms}
      paymentTermLoading={paymentTermLoading}
      resetTempData={resetTempData}
      transportModes={transportModes}
      trasnportModeLoading={trasnportModeLoading}
      returnProductImage={returnProductImage}
      search={search}
      setSearch={setSearch}
      filterData={filterData}
    />
  );
};

export default RequestOrder;
