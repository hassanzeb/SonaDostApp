import React, { useState } from 'react';

const usePendingOrderDetailsViewModel = () => {
  const [ordersData, setOrdersData] = useState([
    {
      id: 1,
      title: 'Sona Urea (P) 50KG',
      orderNumber: '3000435742',
      date: '15-01-2025',
      quantity: '35.0 MT',
      deliver: '30',
      pending: '5',
      totalPending: '30.0 MT',
    },
    {
      id: 2,
      title: 'Sona DAP (P) 40KG',
      orderNumber: '3000435742',
      date: '15-01-2025',
      quantity: '30.0 MT',
      deliver: '0',
      pending: '30',
      totalPending: '5.0 MT',
    },
  ]);
  const pendingDetails = (item) => [
    {label: 'Order Number:', value: item.orderNumber},
    {label: 'Date:', value: item.date},
    {label: 'Quantity:', value: item.quantity},
    {label: 'Deliver:', value: item.deliver},
    {label: 'Pending:', value: item.pending},
    {label: 'Total Pending Quantity', value: item.totalPending, isBold: true},
  ];
  const toggleAccordion = (index, isClose) => {
    let temp = [...ordersData];
    if (isClose) {
    temp[index].isOpen = false;
    } else {
    temp[index].isOpen = !temp[index].isOpen;
    }
    setOrdersData(temp);
  };  
  return {
    states: {
      ordersData,
    },
    functions: {
      pendingDetails, toggleAccordion
    },
  };
};

export default usePendingOrderDetailsViewModel;
