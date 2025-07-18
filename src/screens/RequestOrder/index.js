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
    showConfirmationModal,
    modalType,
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
    returnProductImage,
    setSearch,
    onPressNo,
    onPressCancel,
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
      transportModes={transportModes}
      trasnportModeLoading={trasnportModeLoading}
      modalType={modalType}
      returnProductImage={returnProductImage}
      search={search}
      setSearch={setSearch}
      filterData={filterData}
      showConfirmationModal={showConfirmationModal}
      onPressNo={onPressNo}
      onPressCancel={onPressCancel}
    />
  );
};

export default RequestOrder;
