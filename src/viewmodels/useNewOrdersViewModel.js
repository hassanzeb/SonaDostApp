import React, { useState } from 'react'

const useNewOrdersViewModel = () => {
    const newOrdersData = [
        {
          id: 1,
          orderNumber: '3000435742',
          location: 'Warehouse Allahabad',
          createdDate: '15-01-2025',
          quantity: '10.000 MT Sona DAP',
          issuedDate: '15-01-2025',
          read: '15-01-2025 22:22 PM',
          description: 'Sales order 2000619776 at warehouse allahabad has been created on 15-01-2025 of 10.000 MT Sona DAP.',
        },
        {
          id: 2,
          orderNumber: '3000435742',
          location: 'Warehouse Allahabad',
          createdDate: '15-01-2025',
          quantity: '10.000 MT Sona DAP',
          issuedDate: '15-01-2025',
          read: '15-01-2025 22:22 PM',
          description: 'Sales order 2000619776 at warehouse allahabad has been created on 15-01-2025 of 10.000 MT Sona DAP.',
        },
        {
            id: 3,
            orderNumber: '3000435742',
          location: 'Warehouse Allahabad',
          createdDate: '15-01-2025',
          quantity: '10.000 MT Sona DAP',
          issuedDate: '15-01-2025',
          read: '15-01-2025 22:22 PM',
          description: 'Sales order 2000619776 at warehouse allahabad has been created on 15-01-2025 of 10.000 MT Sona DAP.',
          },
          {
            id: 4,
            orderNumber: '3000435742',
          location: 'Warehouse Allahabad',
          createdDate: '15-01-2025',
          quantity: '10.000 MT Sona DAP',
          issuedDate: '15-01-2025',
          read: '15-01-2025 22:22 PM',
          description: 'Sales order 2000619776 at warehouse allahabad has been created on 15-01-2025 of 10.000 MT Sona DAP.',
          },
      ];
      const [expandedOrders, setExpandedOrders] = useState([]);
      
      const toggleAccordion = (id) => {
        setExpandedOrders(prev => ({
          ...prev,
          [id]: !prev[id], 
        }));
      };

  return {
    states: {
        newOrdersData,
        expandedOrders,
      },
      functions: {
        toggleAccordion,
      },
  }
}

export default useNewOrdersViewModel