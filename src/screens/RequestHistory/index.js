import React from 'react';
import useRequestHistoryViewModel from '../../viewmodels/useRequestHistoryViewModel';
import RequestHistoryView from '../../views/RequestHistoryView';

const RequestHistory = () => {
  const {states, functions} = useRequestHistoryViewModel();
  const {data, loading, pdfLoading, selectedDate} = states;
  const {
    getF1Details,
    toggleAccordion,
    onPressViewSaleOrderReport,
    onPressViewAndDownload,
    onSelectDate,
  } = functions;
  return (
    <RequestHistoryView
      data={data}
      loading={loading}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
      onPressView={onPressViewSaleOrderReport}
      onPressViewAndDownload={onPressViewAndDownload}
      onSelectDate={onSelectDate}
      selectedDate={selectedDate}
      pdfLoading={pdfLoading}
    />
  );
};

export default RequestHistory;
