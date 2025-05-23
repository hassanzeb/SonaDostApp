import React from 'react'
import InvoiceNotificationView from '../../views/InvoiceNotificationView'
import useInvoiceNotificationViewModel from '../../viewmodels/useInvoiceNotificationViewModel'

const InvoiceNotification = () => {
    const { states, functions } = useInvoiceNotificationViewModel();
    const { data, loading, scrollViewRef } = states;
    const { getInvoiceDetails, toggleAccordion, scrollToTop } = functions;
  
    return (
      <InvoiceNotificationView
      data={data}
      loading={loading}
      getInvoiceDetails={getInvoiceDetails}
      toggleAccordion={toggleAccordion}
      scrollToTop={scrollToTop}
      scrollViewRef={scrollViewRef}
      />
    );
}

export default InvoiceNotification