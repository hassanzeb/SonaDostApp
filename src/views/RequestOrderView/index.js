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
  StepNavigationButtonView,
} from './components';
import {
  ConfimrationModal,
  DMSansSemiBold,
  LottieLoader,
  SuccessModal,
} from '../../components';
import {truncate} from '../../utils';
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
  handleNext,
  setTempData,
  tempData,
  showNavButton,
  paymentTerms,
  fetchPaymentTerms,
  paymentTermLoading,
  trasnportModeLoading,
  productImages,
  returnProductImage,
  search,
  setSearch,
  filterData,
  showConfirmationModal,
  onPressNo,
  modalType,
  onPressCancel,
}) => {
  const steps = [
    {
      label: orderDetails[1.1]?.orderType?.orderType?.value ?? 'Order\nType',
      components: [
        <OrderPaymentView
          id={1.1}
          fetchPaymentTerms={fetchPaymentTerms}
          paymentTerms={paymentTerms}
          handleOrderDetail={handleOrderDetail}
          orderDetails={orderDetails}
          tempData={tempData}
          setTempData={setTempData}
          step={2.1}
        />,
      ],
    },
    {
      label:
        truncate(orderDetails[2.1]?.product?.Description) ?? 'Choose\nProduct',
      components: [
        <ProductSelectionView
          id={2.1}
          handleOrderDetail={handleOrderDetail}
          products={products}
          productsImages={productImages}
          productsLoading={productsLoading}
          expandedOrder={expandedOrder}
          toggleAccordion={toggleAccordion}
          returnProductImage={returnProductImage}
          step={2.2}
          search={search}
          setSearch={setSearch}
          filterData={filterData}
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
          setTempData={setTempData}
          tempData={tempData}
          returnProductImage={returnProductImage}
        />,
      ],
    },
    {
      label: orderDetails[3.1]?.location?.value ?? 'Choose\nLocation',
      components: [
        <LocationsView
          id={3.1}
          scrollToTop={scrollToTop}
          handleOrderDetail={handleOrderDetail}
          orderDetails={orderDetails}
          expandedOrder={expandedOrder}
          toggleAccordion={toggleAccordion}
          handleCancelOrder={handleCancelOrder}
          step={4.1}
          locations={locations}
        />,
      ],
    },

    {
      label: orderDetails[4.1]?.transport?.deliveryType?.value
        ? orderDetails[4.1]?.transport?.deliveryType?.value == 'companyCarriage'
          ? 'CC'
          : 'OC'
        : 'Choose\nTransport\nMode',
      components: [
        <TransportView
          id={4.1}
          scrollToTop={scrollToTop}
          handleOrderDetail={handleOrderDetail}
          orderDetails={orderDetails}
          expandedOrder={expandedOrder}
          toggleAccordion={toggleAccordion}
          handleCancelOrder={handleCancelOrder}
          step={4.2}
          transportModes={transportModes}
          resetIssuingStores={resetIssuingStores}
          fetchOrderPrice={fetchOrderPrice}
          fetchIssingStores={fetchIssingStores}
          issuingStoreLoading={issuingStoreLoading}
          issuingStore={issuingStore}
          setTempData={setTempData}
          tempData={tempData}
        />,
        <OrderTypeView
          id={4.2}
          step={4.2}
          orderDetails={orderDetails}
          expandedOrder={expandedOrder}
          toggleAccordion={toggleAccordion}
          returnProductImage={returnProductImage}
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
      <DMSansSemiBold
        style={styles.note}
        name={'Note: Click on a step to go back'}
      />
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
        <LottieLoader
          show={
            priceLoading ||
            issuingStoreLoading ||
            saleOrderLoading ||
            paymentTermLoading ||
            trasnportModeLoading
          }
        />
      </ScrollView>
      {showNavButton && (
        <StepNavigationButtonView
          crurentStep={currentStep}
          handleNext={handleNext}
          scrollToTop={scrollToTop}
          label={currentStep == 4.2 ? 'Submit' : 'Next'}
          // isDisabled={
          //   transport?.deliveryType === '' ||
          //   (transport?.deliveryType === 'ownCarriage' &&
          //     transport?.issuingStore === '')
          //     ? true
          //     : false
          // }
          handleCancelOrder={handleCancelOrder}
        />
      )}
      <ConfimrationModal
        show={showConfirmationModal}
        onPressYes={() => {
          if (modalType === 'create') {
            handleSubmit();
          } else {
            onPressCancel();
          }
        }}
        onPressNo={onPressNo}
        message={
          modalType === 'cancel'
            ? 'Leaving this page will result in the loss of your selected data. Are you sure you want to proceed?'
            : 'Are you sure you want to create order request ?'
        }
      />
    </View>
  );
};

export default RequestOrderView;
