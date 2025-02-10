import React, { useState } from 'react';

const useNewOrdersViewModel = () => {
  const [newOrdersData, setnewOrdersData] = useState([
    {
      id: 1,
      orderNumber: '3000435742',
      location: 'Warehouse Allahabad',
      createdDate: '15-01-2025',
      quantity: '10.000 MT Sona DAP',
      issuedDate: '15-01-2025',
      read: '15-01-2025 22:22 PM',
      description:
        'Sales order 2000619776 at warehouse allahabad has been created on 15-01-2025 of 10.000 MT Sona DAP.',
    },
    {
      id: 2,
      orderNumber: '3000435742',
      location: 'Warehouse Allahabad',
      createdDate: '15-01-2025',
      quantity: '10.000 MT Sona DAP',
      issuedDate: '15-01-2025',
      read: '15-01-2025 22:22 PM',
      description:
        'Sales order 2000619776 at warehouse allahabad has been created on 15-01-2025 of 10.000 MT Sona DAP.',
    },
    {
      id: 3,
      orderNumber: '3000435742',
      location: 'Warehouse Allahabad',
      createdDate: '15-01-2025',
      quantity: '10.000 MT Sona DAP',
      issuedDate: '15-01-2025',
      read: '15-01-2025 22:22 PM',
      description:
        'Sales order 2000619776 at warehouse allahabad has been created on 15-01-2025 of 10.000 MT Sona DAP.',
    },
    {
      id: 4,
      orderNumber: '3000435742',
      location: 'Warehouse Allahabad',
      createdDate: '15-01-2025',
      quantity: '10.000 MT Sona DAP',
      issuedDate: '15-01-2025',
      read: '15-01-2025 22:22 PM',
      description:
        'Sales order 2000619776 at warehouse allahabad has been created on 15-01-2025 of 10.000 MT Sona DAP.',
    },
  ]);
  const getDetails = (item) => [
    { label: 'Order Number:', value: item.orderNumber },
    { label: 'Location:', value: item.location },
    { label: 'Created Date:', value: item.createdDate },
    { label: 'Quantity:', value: item.quantity },
    { label: 'Issued Date:', value: item.issuedDate },
    { label: 'Read:', value: item.read, isBold: true },
  ];
  const toggleAccordion = (index, isClose) => {
    let temp = [...newOrdersData];
    if (isClose) {
    temp[index].isOpen = false;
    } else {
    temp[index].isOpen = !temp[index].isOpen;
    }
    setnewOrdersData(temp);
  };  
  return {
    states: {
      newOrdersData,
    },
    functions: {
      getDetails,toggleAccordion
    },
  };
};

export default useNewOrdersViewModel;
