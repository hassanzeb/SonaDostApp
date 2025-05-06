import React from 'react';
import useRequestHistoryViewModel from '../../viewmodels/useRequestHistoryViewModel';
import RequestHistoryView from '../../views/RequestHistoryView';

const RequestHistory = () => {
  const {states, functions} = useRequestHistoryViewModel();
  const {data, loading, pdfLoading, selectedDate, search, filterData} = states;
  const {
    getF1Details,
    toggleAccordion,
    onPressViewAndDownload,
    onSelectDate,
    setSearch,
  } = functions;
  return (
    <RequestHistoryView
      data={data}
      loading={loading}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
      onPressViewAndDownload={onPressViewAndDownload}
      onSelectDate={onSelectDate}
      setSearch={setSearch}
      search={search}
      filterData={filterData}
      selectedDate={selectedDate}
      pdfLoading={pdfLoading}
    />
  );
};

export default RequestHistory;
