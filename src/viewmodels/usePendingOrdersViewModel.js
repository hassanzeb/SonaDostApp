const usePendingOrdersViewModel = () => {
  const headers = ['Products', 'Plant', 'Warehouse', 'Detail', 'Total'];

  const ordersData = [
    {
      id: 1,
      product: 'Sona Urea (G)',
      plant: 24.0,
      warehouse: 0.0,
      detail: 'icon',
      total: 24.0,
    },
    {
      id: 2,
      product: 'Sona Urea (G)',
      plant: 24.0,
      warehouse: 0.0,
      detail: 'icon',
      total: 24.0,
    },
  ];
  return {
    states: {
      headers,
      ordersData,
    },
  };
};

export default usePendingOrdersViewModel;
