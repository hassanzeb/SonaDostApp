import React from 'react';
import useOrderSummaryViewModel from '../../viewmodels/useOrderSummaryViewModel';
import OrderSummaryView from '../../views/OrderSummaryView';

const OrderSummary = ({navigation, route}) => {
  const {states, functions} = useOrderSummaryViewModel({navigation, route});
  const data = route?.params || {};
  const {
    fiData,
    orderDetails,
    orderNumber,
    showSuccessModal,
    loading,
    createOrderLoading,
    saleOrderResponce,
    showMessagesModal,
    selectedPercentage,
    message,
    showAskModal,
    expandedOrder,
  } = states;
  const {
    toggleAccordion,
    fiDetails,
    handleCloseModal,
    handleCancel,
    handleSubmit,
    onSelectFi,
    onCloseMessageModal,
    copyToClipboard,
    onPressGenerateSalesOrder,
    onPressNo,
  } = functions;
  return (
    <OrderSummaryView
      orderDetails={orderDetails}
      toggleAccordion={toggleAccordion}
      fiData={fiData}
      fiDetails={fiDetails}
      handleCancel={handleCancel}
      handleSubmit={handleSubmit}
      handleCloseModal={handleCloseModal}
      orderNumber={orderNumber}
      showSuccessModal={showSuccessModal}
      loading={loading}
      data={data}
      onSelectFi={onSelectFi}
      createOrderLoading={createOrderLoading}
      saleOrderResponce={saleOrderResponce}
      showMessagesModal={showMessagesModal}
      onCloseMessageModal={onCloseMessageModal}
      selectedPercentage={selectedPercentage}
      message={message}
      copyToClipboard={copyToClipboard}
      showAskModal={showAskModal}
      onPressGenerateSalesOrder={onPressGenerateSalesOrder}
      onPressNo={onPressNo}
      expandedOrder={expandedOrder}
    />
  );
};

export default OrderSummary;
