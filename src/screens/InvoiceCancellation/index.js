import React from 'react';
import useInvoiceCancellationViewModel from '../../viewmodels/useInvoiceCancellationViewModel';
import InvoiceCancellationView from '../../views/InvoiceCancellationView';

const InvoiceCancellation = () => {
  const {states, functions} = useInvoiceCancellationViewModel();
  const {data} = states;
  const {getDetails, toggleAccordion} = functions;

  return (
    <InvoiceCancellationView
      data={data}
      getDetails={getDetails}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default InvoiceCancellation;
