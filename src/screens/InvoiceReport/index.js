import React from 'react';
import useInvoiceReportViewModel from '../../viewmodels/useInvoiceReportViewModel';
import InvoiceReportView from '../../views/InvoiceReportView';

const InvoiceReport = () => {
  const {states, functions} = useInvoiceReportViewModel();
  const {data} = states;
  const {getF1Details, toggleAccordion} = functions;

  return (
    <InvoiceReportView
      data={data}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default InvoiceReport;
