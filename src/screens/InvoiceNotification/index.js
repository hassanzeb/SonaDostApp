import React from 'react'
import InvoiceNotificationView from '../../views/InvoiceNotificationView'
import useInvoiceNotificationViewModel from '../../viewmodels/useInvoiceNotificationViewModel'

const InvoiceNotification = () => {
    const { states, functions } = useInvoiceNotificationViewModel();
    const { data } = states;
    const { getInvoiceDetails } = functions;
  
    return (
      <InvoiceNotificationView
      data={data}
      getInvoiceDetails={getInvoiceDetails}
      />
    );
}

export default InvoiceNotification