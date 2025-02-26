import React, { useState } from 'react'

const useSalesOrderRequestViewModel = (route) => {
    const [selectedStatus, setSelectedStatus] = useState(route?.params?.status);
    console.log(route)
    const data = [
        {
          id: 1,
          requestId: '47392856103928471056',
          status: 'Approved',
          amount: '100,000.5',
          product: 'Sona Urea',
        },
        {
          id: 2,
          requestId: '47392856103928471056',
          status: 'Approved',
          amount: '1,520,000',
          product: 'Sona Urea',
        },
        {
          id: 3,
          requestId: '47392856103928471056',
          status: 'Approved',
          amount: '520,000',
          product: 'Sona Urea',
        },
        {
          id: 4,
          requestId: '47392856103928471056',
          status: 'Pending',
          amount: '520,000',
          product: 'Sona Urea',
        },
        {
          id: 5,
          requestId: '47392856103928471056',
          status: 'Pending',
          amount: '520,000',
          product: 'Sona Urea',
        },
        {
          id: 6,
          requestId: '47392856103928471056',
          status: 'Rejected',
          amount: '520,000',
          product: 'Sona Urea',
        },
        {
          id: 7,
          requestId: '47392856103928471056',
          status: 'Rejected',
          amount: '520,000',
          product: 'Sona Urea',
        },
      ];
    const filteredData = data.filter((item) => item.status === selectedStatus);
  return {
    states: {
        data, filteredData, setSelectedStatus, selectedStatus
    },
}
}

export default useSalesOrderRequestViewModel