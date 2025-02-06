import React from 'react';

const useInvoiceNotificationViewModel = () => {
  const data = [
    {
      id: 1,
      invoiceNumber: '3000435742',
      createdDate: '15-01-2025',
      quantity: '10.000 MT Sona DAP',
      location: 'Warehouse Allahabad',
      issuedDate: '15-01-2025',
      read: '15-01-2025 22:22 PM',
      description:
        'Sales order 2000619776 at warehouse allahabad has been created on 15-01-2025 of 10.000 MT Sona DAP.',
    },
    {
      id: 2,
      invoiceNumber: '3000435742',
      createdDate: '15-01-2025',
      quantity: '10.000 MT Sona DAP',
      location: 'Warehouse Allahabad',
      issuedDate: '15-01-2025',
      read: '15-01-2025 22:22 PM',
      description:
        'Sales order 2000619776 at warehouse allahabad has been created on 15-01-2025 of 10.000 MT Sona DAP.',
    },
    {
      id: 3,
      invoiceNumber: '3000435742',
      createdDate: '15-01-2025',
      quantity: '10.000 MT Sona DAP',
      location: 'Warehouse Allahabad',
      issuedDate: '15-01-2025',
      read: '15-01-2025 22:22 PM',
      description:
        'Sales order 2000619776 at warehouse allahabad has been created on 15-01-2025 of 10.000 MT Sona DAP.',
    },
    {
      id: 4,
      invoiceNumber: '3000435742',
      createdDate: '15-01-2025',
      quantity: '10.000 MT Sona DAP',
      location: 'Warehouse Allahabad',
      issuedDate: '15-01-2025',
      read: '15-01-2025 22:22 PM',
      description:
        'Sales order 2000619776 at warehouse allahabad has been created on 15-01-2025 of 10.000 MT Sona DAP.',
    },
  ];
  const getInvoiceDetails = (item) => [
    { label: 'Invoice Number:', value: item.invoiceNumber },
    { label: 'Created Date:', value: item.createdDate },
    { label: 'Quantity:', value: item.quantity },
    { label: 'Location:', value: item.location },
    { label: 'Issued Date:', value: item.issuedDate },
    { label: 'Read:', value: item.read, isBold: true },
  ];

  return {
    states: {
      data,
    },
    functions: {
        getInvoiceDetails
    },
  };
};

export default useInvoiceNotificationViewModel;
