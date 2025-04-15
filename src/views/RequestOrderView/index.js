import React from 'react';
import {ScrollView, View} from 'react-native';
import styles from './styles';

import {
  OrderPaymentView,
  OrderTypeView,
  ProductQuantityView,
  ProductSelectionView,
  StepperView,
  LocationsView,
  TransportView,
} from './components';
import {LoadingModal, SuccessModal} from '../../components';

const RequestOrderView = ({
  orderDetails,
  expandedOrder,
  toggleAccordion,
  handleOrderDetail,
  currentStep,
  products,
  handleCancelOrder,
  issuingStore,
  transportModes,
  locations,
  handleSubmit,
  showSuccessModal,
  productsLoading,
  fetchOrderPrice,
  priceLoading,
  fetchIssingStores,
  issuingStoreLoading,
  saleOrderLoading,
  resetIssuingStores,
  scrollViewRef,
  scrollToTop,
  orderResponce,
  closeModal,
}) => {
  const steps = [
    {
      label: 'Order\nType',
      components: [
        <OrderPaymentView
          id={1.1}
          handleOrderDetail={handleOrderDetail}
          orderDetails={orderDetails}
          step={2.1}
        />,
      ],
    },
    {
      label: 'Choose\nProduct',
      components: [
        <ProductSelectionView
          id={2.1}
          handleOrderDetail={handleOrderDetail}
          products={products}
          productsLoading={productsLoading}
          expandedOrder={expandedOrder}
          toggleAccordion={toggleAccordion}
          step={2.2}
        />,

        <ProductQuantityView
          id={2.2}
          scrollToTop={scrollToTop}
          handleOrderDetail={handleOrderDetail}
          orderDetails={orderDetails}
          expandedOrder={expandedOrder}
          toggleAccordion={toggleAccordion}
          handleCancelOrder={handleCancelOrder}
          step={3.1}
        />,
      ],
    },
    {
      label: 'Choose\nTransport\nMode',
      components: [
        <LocationsView
          id={3.1}
          scrollToTop={scrollToTop}
          handleOrderDetail={handleOrderDetail}
          orderDetails={orderDetails}
          expandedOrder={expandedOrder}
          toggleAccordion={toggleAccordion}
          handleCancelOrder={handleCancelOrder}
          step={3.2}
          locations={locations}
        />,
        <TransportView
          id={3.2}
          scrollToTop={scrollToTop}
          handleOrderDetail={handleOrderDetail}
          orderDetails={orderDetails}
          expandedOrder={expandedOrder}
          toggleAccordion={toggleAccordion}
          handleCancelOrder={handleCancelOrder}
          step={4.1}
          transportModes={transportModes}
          resetIssuingStores={resetIssuingStores}
          fetchOrderPrice={fetchOrderPrice}
          fetchIssingStores={fetchIssingStores}
          issuingStoreLoading={issuingStoreLoading}
          issuingStore={issuingStore}
        />,
      ],
    },

    {
      label: 'Order\nSummary',
      components: [
        <OrderTypeView
          id={4.1}
          step={4.1}
          scrollToTop={scrollToTop}
          orderDetails={orderDetails}
          handleOrderDetail={handleOrderDetail}
          expandedOrder={expandedOrder}
          toggleAccordion={toggleAccordion}
          handleSubmit={handleSubmit}
          handleCancelOrder={handleCancelOrder}
        />,
      ],
    },
  ];

  const renderComponent = () => {
    const stepStr = currentStep?.toString();
    const [mainStep, subStep] = stepStr?.split('.')?.map(Number);
    return steps[mainStep - 1]?.components[subStep - 1];
  };

  return (
    <View style={styles.container}>
      <StepperView
        steps={steps}
        currentStep={currentStep}
        handleOrderDetail={handleOrderDetail}
      />
      <ScrollView
        ref={scrollViewRef}
        style={styles.mainContainer}
        contentContainerStyle={styles.textScrollView}
        showsVerticalScrollIndicator={false}>
        {renderComponent()}
        <SuccessModal
          handleClose={closeModal}
          requestId={orderResponce?.ReqId ?? '--'}
          message={orderResponce?.Msg ?? '--'}
          show={showSuccessModal}
        />
        <LoadingModal
          show={priceLoading || issuingStoreLoading || saleOrderLoading}
        />
      </ScrollView>
    </View>
  );
};

export default RequestOrderView;
