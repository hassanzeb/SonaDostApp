const useNewRequestSummaryViewModel = () => {
  const data = [
    {
      id: 1,
      requestId: '1990841635',
      dealerName: 'Tariq Enterprises (1006635)',
      productQuality: '100 Bags',
      amount: 'Rs. 592,983.5',
      product: 'Sona Urea',
      balanceQuota: '550 Bags',
    },
    {
      id: 2,
      requestId: '1990841635',
      dealerName: 'Tariq Enterprises (1006635)',
      productQuality: '100 Bags',
      amount: 'Rs. 592,983.5',
      product: 'Sona Boron',
      balanceQuota: '400 Bags',
    },
    {
      id: 3,
      requestId: '1990841635',
      dealerName: 'Tariq Enterprises (1006635)',
      productQuality: '100 Bags',
      amount: 'Rs. 592,983.5',
      product: 'Sona Urea',
      balanceQuota: '550 Bags',
    },
    {
      id: 4,
      requestId: '1990841635',
      dealerName: 'Tariq Enterprises (1006635)',
      productQuality: '100 Bags',
      amount: 'Rs. 592,983.5',
      product: 'Sona Urea',
      balanceQuota: '550 Bags',
    },
    {
      id: 5,
      requestId: '1990841635',
      dealerName: 'Tariq Enterprises (1006635)',
      productQuality: '100 Bags',
      amount: 'Rs. 592,983.5',
      product: 'Sona DAP',
      balanceQuota: '550 Bags',
    },
  ];

  return {
    states: {
      data,
    },
  };
};

export default useNewRequestSummaryViewModel;
