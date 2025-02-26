import React from 'react';
import useInvoiceReportViewModel from '../../viewmodels/useInvoiceReportViewModel';
import InvoiceReportView from '../../views/InvoiceReportView';

const InvoiceReport = () => {
  const {states, functions} = useInvoiceReportViewModel();
  const {data, loading} = states;
  const {getF1Details, toggleAccordion, onPressViewInvoiceReport} = functions;

  return (
    <InvoiceReportView
      data={data}
      loading={loading}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
      onPressViewInvoiceReport={onPressViewInvoiceReport}
    />
    
  );
};

export default InvoiceReport;
