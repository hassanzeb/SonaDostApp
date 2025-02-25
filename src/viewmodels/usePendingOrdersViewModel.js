import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';

const usePendingOrdersViewModel = ({navigation}) => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const getAllPendingOrders = async () => {
    let apiData = {
      'sap-client': '500',
      $filter: `KUNNR eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.order.getPendingOrders, apiData);
      if (res?.d?.results?.length > 0) {
        setData(res?.d?.results);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getAllPendingOrders();
    }, []),
  );
  const headers = [
    {name: 'Products', key: 'PROD'},
    {name: 'Plant', key: 'PEND_PLANT'},
    {name: 'Warehouse', key: 'PEND_WH'},
    {name: 'Total', key: 'TOTAL'},
    {name: 'Detail', key: 'detail'},
  ];

  const getSum = () => {
    let sum = 0;
    data?.forEach(item => {
      sum = sum + parseFloat(item?.TOTAL);
    });
    return sum.toFixed(2);
  };

  const onPressEyeIcon = index => {
    navigation.navigate('PendingOrderDetails', {product: data[index].PROD});
  };

  const chartData = [
    {
      value: 86.95,
      label: 'Sona Urea',
      color: '#8E8E93',
      percentage: '4.71%',
      strokeColor: '#8E8E93',
      labelLineConfig: {color: '#8E8E93'},
    },

    {
      value: 162.59,
      label: 'Sona DAP',
      color: '#34C9A5',
      percentage: '8.81%',
      strokeColor: '#34C9A5',
      labelLineConfig: {color: '#34C9A5'},
    },

    {
      value: 230.63,
      label: 'FFC DAP',
      color: '#FFD700',
      percentage: '12.50%',
      strokeColor: '#FFD700',
      labelLineConfig: {color: '#FFD700'},
    },

    {
      value: 121,
      label: 'FFC SOP',
      color: '#007AFF',
      percentage: '6.56%',
      labelLineConfig: {color: '#007AFF'},
    },
    {
      value: 153.03,
      label: 'FFC SOP',
      color: '#FFA500',
      percentage: '8.30%',
      labelLineConfig: {color: '#FFA500'},
    },

    {
      value: 131,
      label: 'FFC MOP',
      color: '#4B89DC',
      percentage: '7.10%',
      labelLineConfig: {color: '#4B89DC'},
    },

    {
      value: 180.29,
      label: 'Sona Zinc',
      color: '#1ABC9C',
      percentage: '9.77%',
      labelLineConfig: {color: '#1ABC9C'},
    },
  ];

  return {
    states: {
      headers,
      loading,
      data,
      chartData,
    },
    functions: {
      onPressEyeIcon,
      getSum,
    },
  };
};

export default usePendingOrdersViewModel;
