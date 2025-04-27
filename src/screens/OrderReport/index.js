import React from 'react';
import OrderReportView from '../../views/OrderReportView';
import useOrderReportViewMdodel from '../../viewmodels/useOrderReportViewModel';

const OrderReport = () => {
  const {states, functions} = useOrderReportViewMdodel();
  const {data, loading, pdfLoading} = states;
  const {
    getF1Details,
    toggleAccordion,
    onPressViewSaleOrderReport,
    onPressViewAndDownload,
  } = functions;
  return (
    <OrderReportView
      data={data}
      loading={loading}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
      onPressView={onPressViewSaleOrderReport}
      onPressViewAndDownload={onPressViewAndDownload}
      pdfLoading={pdfLoading}
    />
  );
};

export default OrderReport;
