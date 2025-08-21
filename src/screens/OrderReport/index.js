import React from 'react';
import OrderReportView from '../../views/OrderReportView';
import useOrderReportViewMdodel from '../../viewmodels/useOrderReportViewModel';

const OrderReport = () => {
  const {states, functions} = useOrderReportViewMdodel();
  const {data, loading, pdfLoading, scrollViewRef} = states;
  const {
    getF1Details,
    toggleAccordion,
    onPressViewSaleOrderReport,
    onPressViewAndDownload,
    scrollToTop,
    scrollToEnd,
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
      scrollToTop={scrollToTop}
      scrollViewRef={scrollViewRef}
      scrollToEnd={scrollToEnd}
    />
  );
};

export default OrderReport;
