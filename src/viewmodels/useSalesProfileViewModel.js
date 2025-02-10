const useSalesProfileViewModel = () => {
  const header = [
    {name: 'Products', key: 'productName'},
    {name: 'Jan Sales', key: 'janSales'},
    {name: 'Year 2024', key: 'year2024Sales'},
  ];

  const data = [
    {
      janSales: '85',
      productName: 'Sona Urea (P)',
      year2024Sales: '85',
    },

    {
      janSales: '0',
      year2024Sales: '0',
      productName: 'Sona Urea (G)',
    },
    {
      janSales: '0',
      year2024Sales: '0',
      productName: 'Sona DAP',
    },
    {
      janSales: '0',
      year2024Sales: '0',
      productName: 'FFC DAP',
    },
    {
      janSales: '0',
      year2024Sales: '0',
      productName: 'FFC MOP',
    },
    {
      janSales: '0',
      year2024Sales: '0',
      productName: 'Sona Zinc',
    },
    {
      janSales: '0',
      year2024Sales: '0',
      productName: 'Sona Boron',
    },
  ];

  return {
    states: {
      header,
      data,
    },
  };
};

export default useSalesProfileViewModel;
