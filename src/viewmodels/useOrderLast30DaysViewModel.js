import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import moment from 'moment';
import {useFocusEffect} from '@react-navigation/native';

const useOrderLast30DaysViewModel = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const getOrders = async () => {
    let apiData = {
      'sap-client': '500',
      $filter: "DEALER eq '1007983'",
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.order.getLast30DaysOrder, apiData);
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
      getOrders();
    }, []),
  );

  const getF1Details = item => [
    {label: 'Order Number:', value: item.ORDERNO ?? '--'},
    {
      label: 'Date:',
      value: item.CDATE
        ? moment(item?.CDATE, 'DDMMYYYY').format('DD-MM-YYYY')
        : '--',
    },
    {label: 'Product:', value: item?.PROD ?? '--'},
    {label: 'Quantity:', value: item.QTY ?? '--'},
    {label: 'Plant - Warehouse:', value: item.NAME ?? '--'},
  ];
  const toggleAccordion = (index, isClose) => {
    let temp = [...data];
    if (isClose) {
      temp[index].isOpen = false;
    } else {
      temp[index].isOpen = !temp[index].isOpen;
    }
    setData(temp);
  };
  return {
    states: {
      data,
      loading,
    },
    functions: {
      getF1Details,
      toggleAccordion,
    },
  };
};

export default useOrderLast30DaysViewModel;
