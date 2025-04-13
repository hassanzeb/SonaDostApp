import React from 'react'
import InvoiceNotificationView from '../../views/InvoiceNotificationView'
import useInvoiceNotificationViewModel from '../../viewmodels/useInvoiceNotificationViewModel'

const InvoiceNotification = () => {
    const { states, functions } = useInvoiceNotificationViewModel();
    const { data, loading } = states;
    const { getInvoiceDetails, toggleAccordion } = functions;
  
    return (
      <InvoiceNotificationView
      data={data}
      loading={loading}
      getInvoiceDetails={getInvoiceDetails}
      toggleAccordion={toggleAccordion}
      />
    );
}

export default InvoiceNotification