import React, { useState } from 'react';

const usePendingOrderDetailsViewModel = () => {
  const ordersData = [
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
  ];

  const [expandedOrders, setExpandedOrders] = useState(ordersData.map(order => order.id));

  const toggleAccordion = (id) => {
    setExpandedOrders(prev =>
      prev.includes(id) ? prev.filter(orderId => orderId !== id) : [...prev, id]
    );
  };

  return {
    states: {
      ordersData,
      expandedOrders,
    },
    functions: {
      toggleAccordion,
    },
  };
};

export default usePendingOrderDetailsViewModel;
