import {useCallback, useRef, useState} from 'react';
import endpoints from '../api/endpoints';
import {get} from '../api';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';
import {Linking} from 'react-native';
import {useSelector} from 'react-redux';
import {CLIENT} from '../../config';

const useOrderLast60DaysViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const scrollViewRef = useRef(null);

  const getOrders = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `DEALER eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.order.getLast60DaysOrder, apiData);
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

  const onPressLast60DaysOrderReport = () =>
    Linking.openURL(
      `https://ffcportal.ffc.com.pk:8881/opendocumentnew/orders60days.jsp?dealer=${user?.CUSTCODE}41c19b9a34371b8d`,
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
  const scrollToTop = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToOffset({offset: 0, animated: true});
    }
  };
  return {
    states: {
      data,
      loading,
      scrollViewRef,
    },
    functions: {
      getF1Details,
      toggleAccordion,
      scrollToTop,
      onPressLast60DaysOrderReport,
    },
  };
};

export default useOrderLast60DaysViewModel;
