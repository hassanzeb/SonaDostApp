const useSalesCurrenMonthViewModel = () => {
  const header = [
    {name: 'Products', key: 'productName'},
    {name: 'January Sales', key: 'yearToDate'},
  ];

  const data = [
    {
      yearToDate: '85',
      productName: 'Sona Urea (P)',
    },
    {
      yearToDate: '0',
      productName: 'Sona Urea (G)',
    },
    {
      yearToDate: '0',
      productName: 'Sona DAP',
    },
    {
      yearToDate: '0',
      productName: 'FFC DAP',
    },
    {
      yearToDate: '0',
      productName: 'FFC MOP',
    },
    {
      yearToDate: '0',
      productName: 'Sona Zinc',
    },
    {
      yearToDate: '0',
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

export default useSalesCurrenMonthViewModel;
