import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import {CLIENT} from '../../config';

const usePendingOrdersViewModel = ({navigation}) => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const getAllPendingOrders = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `KUNNR eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.order.getPendingOrders, apiData);

      console.log(res?.d?.results);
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

  return {
    states: {
      headers,
      loading,
      data,
    },
    functions: {
      onPressEyeIcon,
      getSum,
    },
  };
};

export default usePendingOrdersViewModel;
