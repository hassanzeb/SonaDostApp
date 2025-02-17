import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';

const usePendingOrdersViewModel = ({navigation}) => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const getAllPendingOrders = async () => {
    try {
      setLoading(true);
      let apiData = {
        $filter: `$KUNNR eq '${user?.CUSTCODE}'`,
      };
      const res = await get(endpoints.order.getPendingOrders, apiData);
      if (res?.d) {
        console.log('ADASDASDAD', res?.d);
      }
    } catch (e) {
      console.log('Error', e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getAllPendingOrders();
    }, []),
  );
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
