import React from 'react'

const useQuotaSummaryListViewModel = () => {
    const headers = [
        {name: 'Dealer Name', key: 'dealer'},
        {name: 'Products', key: 'product'},
        {name: 'Total Balance', key: 'balance'},
        {name: 'Action', key: 'detail'},
      ];
      const quotaData = [
        {
          id: 1,
          dealer: 'Tariq Enterprises',
          product: 'Sona Urea',
          balance: 70,
          action: 'icon',
        },
        {
          id: 2,
          dealer: 'Tariq Enterprises',
          product: 'Sona Urea',
          balance: 70,
          action: 'icon',
        },
        {
            id: 3,
            dealer: 'Tariq Enterprises',
            product: 'Sona Urea',
            balance: 70,
            action: 'icon',
          },
          {
            id: 4,
            dealer: 'Tariq Enterprises',
            product: 'Sona Urea',
            balance: 70,
            action: 'icon',
          },
          {
            id: 5,
            dealer: 'Tariq Enterprises',
            product: 'Sona Urea',
            balance: 70,
            action: 'icon',
          },
          {
            id: 6,
            dealer: 'Tariq Enterprises',
            product: 'Sona Urea',
            balance: 70,
            action: 'icon',
          },
      ];
  return {
    states: {
        headers,
        quotaData,
    },
  }
}

export default useQuotaSummaryListViewModel