import React, { useCallback, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { get } from '../api';
import endpoints from '../api/endpoints';
import { useFocusEffect } from '@react-navigation/native';
import { CLIENT } from '../../config';

const useNewOrdersViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [newOrdersData, setnewOrdersData] = useState(null);
  const scrollViewRef = useRef(null);

  const getNewOrderDetails = async() => {
    let apiData = {
  'sap-client':CLIENT,
      $filter: `DEALER eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.order.getOrders, apiData);
      if (res?.d?.results?.length > 0) {
        setnewOrdersData(res?.d?.results);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  }
   useFocusEffect(
      useCallback(() => {
        getNewOrderDetails();
      }, []),
    );
    
  const getDetails = (item) => [
    { label: 'Order Number:', value: item.ORDERNO },
    { label: 'Location:', value: item.WAREH },
    { label: 'Created Date:', value: item.ORDDATE1 },
    { label: 'Quantity:', value: item.QTY },
    { label: 'Issued Date:', value: item.ORDDATE1 },
    { label: 'Read:', value: item.READDATE, isBold: true },
  ];
  const toggleAccordion = (index, isClose) => {
    let temp = [...newOrdersData];
    if (isClose) {
    temp[index].isOpen = false;
    } else {
    temp[index].isOpen = !temp[index].isOpen;
    }
    setnewOrdersData(temp);
  };  
  const scrollToTop = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToOffset({offset: 0, animated: true});
    }
  };
  return {
    states: {
      newOrdersData, loading, scrollViewRef
    },
    functions: {
      getDetails,toggleAccordion, scrollToTop
    },
  };
};

export default useNewOrdersViewModel;
