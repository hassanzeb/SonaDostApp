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
  } = states;
  const {
    toggleAccordion,
    fiDetails,
    handleCloseModal,
    handleCancel,
    handleSubmit,
    onSelectFi,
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
    />
  );
};

export default OrderSummary;
