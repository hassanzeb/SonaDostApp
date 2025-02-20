import React, { useState } from 'react'

const useRequestForApprovalViewModel = () => {
  const [isOrderExpanded, setIsOrderExpanded] = useState(true);
    const data = {
      dealerDetails: {            
          requestId: '1990841635',
          dealerName: 'Tariq Enterprises',
          dealerCode: "1006635",
          requestedDate: "10-02-2025",
          time: '06:30 PM',
      },
      orderDetails: {            
          orderType: 'Cash Order',
          product: 'SONA UREA',
          quantity: 100,
          price: "MRP: Rs 11,859.67",
          deliveryType: 'Company Carriage',
          location: 'Plant',
          grandTotal: 'MRP Rs.592,983.5',
      },
    };
    const getDealerDetails = [
      { label: 'Request ID:', value: data.dealerDetails.requestId },
      { label: 'Dealer Name:', value: data.dealerDetails.dealerName },
      { label: 'Dealer Code:', value: data.dealerDetails.dealerCode },
      { label: 'Requested Date:', value: data.dealerDetails.requestedDate },
      { label: 'Time:', value: data.dealerDetails.time },
      { label: 'Dealer Quota:', value: 'View Quota', isLink: true }, 
    ];
  
    const getOrderDetails = [
      { label: 'Order Type:', value: data.orderDetails.orderType },
      { label: 'Product:', value: data.orderDetails.product },
      { label: 'Quantity (Bag):', value: data.orderDetails.quantity },
      { label: 'Price (Bag):', value: data.orderDetails.price },
      { label: 'Location:', value: data.orderDetails.location },
      { label: 'Delivery Type:', value: data.orderDetails.deliveryType },
      { label: 'Grand Total:', value: data.orderDetails.grandTotal, isBold: true},
    ];
    const toggleAccordion = () => {
      setIsOrderExpanded((prev) => !prev);
    };
      return {
        states: {
          data,isOrderExpanded, getDealerDetails, getOrderDetails
        },
        functions: {
          toggleAccordion,
        },
      };
    };
export default useRequestForApprovalViewModel