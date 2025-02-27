import React from 'react';
import useOrderSummaryViewModel from '../../viewmodels/useOrderSummaryViewModel';
import OrderSummaryView from '../../views/OrderSummaryView';

const OrderSummary = ({navigation}) => {
  const {states, functions} = useOrderSummaryViewModel({navigation});
  const {fiData, orderDetails, orderNumber, showSuccessModal} = states;
  const {
    toggleAccordion,
    fiDetails,
    handleCloseModal,
    handleCancel,
    handleSubmit,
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
    />
  );
};

export default OrderSummary;
