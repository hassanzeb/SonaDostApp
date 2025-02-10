import React from 'react';
import OrderReportView from '../../views/OrderReportView';
import useOrderReportViewMdodel from '../../viewmodels/useOrderReportViewModel';

const OrderReport = () => {
  const {states, functions} = useOrderReportViewMdodel();
  const {data} = states;
  const {getF1Details, toggleAccordion} = functions;

  return (
    <OrderReportView
      data={data}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default OrderReport;
