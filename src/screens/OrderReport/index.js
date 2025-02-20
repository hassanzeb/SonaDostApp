import React from 'react';
import OrderReportView from '../../views/OrderReportView';
import useOrderReportViewMdodel from '../../viewmodels/useOrderReportViewModel';

const OrderReport = () => {
  const {states, functions} = useOrderReportViewMdodel();
  const {data, loading} = states;
  const {getF1Details, toggleAccordion, onPressViewSaleOrderReport} = functions;

  return (
    <OrderReportView
      data={data}
      loading={loading}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
      onPressViewSaleOrderReport={onPressViewSaleOrderReport}
    />
  );
};

export default OrderReport;
