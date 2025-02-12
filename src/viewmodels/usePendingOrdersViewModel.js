const usePendingOrdersViewModel = ({navigation}) => {
  const headers = [
    {name: 'Products', key: 'product'},
    {name: 'Plant', key: 'plant'},
    {name: 'Warehouse', key: 'warehouse'},
    {name: 'Detail', key: 'detail'},
    {name: 'Total', key: 'total'},
  ];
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
  const onPressEyeIcon = () => navigation.navigate('PendingOrderDetails');

  return {
    states: {
      headers,
      ordersData,
    },
    functions: {
      onPressEyeIcon,
    },
  };
};

export default usePendingOrdersViewModel;
