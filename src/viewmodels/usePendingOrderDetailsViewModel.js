import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';
import {CLIENT} from '../../config';

const usePendingOrderDetailsViewModel = ({route}) => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const {product} = route?.params || {};


  const getPendingOrderDetailsAndFilterByName = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `CUSTOMER eq '000${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.order.getPendingOrderDetails, apiData);
      console.log(res?.d?.results);
      if (res?.d?.results?.length > 0) {
        setData(res?.d?.results?.filter(_product => _product?.PROD == product));
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getPendingOrderDetailsAndFilterByName();
    }, []),
  );

  const [ordersData, setOrdersData] = useState([
    {
      id: 1,
      title: 'Sona Urea (P) 50KG',
      orderNumber: '3000435742',
      date: '15-01-2025',
      quantity: '35.0 MT',
      deliver: '30',
      pending: '5',
      totalPending: '30.0 MT',
    },
    {
      id: 2,
      title: 'Sona DAP (P) 40KG',
      orderNumber: '3000435742',
      date: '15-01-2025',
      quantity: '30.0 MT',
      deliver: '0',
      pending: '30',
      totalPending: '5.0 MT',
    },
  ]);
  const pendingDetails = item => [
    {label: 'Order Number:', value: item?.ORDER_NUMBER ?? '--'},
    {
      label: 'Date:',
      value: item?.ORDER_DATE
        ? moment(item?.ORDER_DATE, 'DDMMYYYY').format('DD-MM-YYYY')
        : '--',
    },
    {label: 'Quantity:', value: item?.ORDQTY ?? '--'},
    {label: 'Deliver:', value: item.DELQTY ?? '--'},
    {label: 'Pending:', value: item.PO_QTY ?? '--'},
    {label: 'Total Pending Quantity', value: item.PO_QTY ?? '--', isBold: true},
  ];
  const toggleAccordion = (index, isClose) => {
    let temp = [...data];
    if (isClose) {
      temp[index].isOpen = false;
    } else {
      temp[index].isOpen = !temp[index].isOpen;
    }
    setOrdersData(temp);
  };

  return {
    states: {
      ordersData,
      data,
      loading,
    },
    functions: {
      pendingDetails,
      toggleAccordion,
    },
  };
};

export default usePendingOrderDetailsViewModel;
