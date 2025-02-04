const useSalesPreviousYearView = () => {
  const header = [
    {name: 'Products', key: 'productName'},
    {name: 'Year to Date', key: 'yearToDate'},
    {name: 'Year 2024', key: 'year2024Sales'},
  ];

  const data = [
    {
      yearToDate: '0',
      productName: 'Sona Urea (P)',
      year2024Sales: '565',
    },

    {
      yearToDate: '0',
      year2024Sales: '89,4',
      productName: 'Sona Urea (G)',
    },
    {
      yearToDate: '0',
      year2024Sales: '140.45',
      productName: 'Sona DAP',
    },
    {
      yearToDate: '0',
      year2024Sales: '6',
      productName: 'FFC DAP',
    },
    {
      yearToDate: '0',
      year2024Sales: '0',
      productName: 'FFC MOP',
    },
    {
      yearToDate: '0',
      year2024Sales: '0',
      productName: 'Sona Zinc',
    },
    {
      yearToDate: '0',
      year2024Sales: '0.18',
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

export default useSalesPreviousYearView;
