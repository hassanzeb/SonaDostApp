import {useCallback, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {CLIENT} from '../../config';
import {cleanNumber} from '../utils';
import {COLORS} from '../theme/colors';
import moment from 'moment';

const useNewOrdersViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [newOrdersData, setnewOrdersData] = useState(null);
  const scrollViewRef = useRef(null);

  const getNewOrderDetails = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `DEALER eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.notification.getOrders, apiData);
      if (res?.d?.results?.length > 0) {
        const unreadItems = res?.d?.results?.filter(
          item => item.RECTYP === 'NEW',
        );
        if (unreadItems.length > 0) {
          markNotificationAsRead(unreadItems);
        }
        setnewOrdersData(res?.d?.results);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };
  useFocusEffect(
    useCallback(() => {
      getNewOrderDetails();
    }, []),
  );

  const markNotificationAsRead = async notifications => {
    try {
      notifications?.forEach(async item => {
        let apiData = {
          Dealer: item?.DEALER,
          Docnumb: item?.ORDERNO,
          Doctype: item?.DOCTYPE,
          Readdate: moment().format('DD-MM-YYYY hh:mm A'),
        };
        await post(endpoints.notification.markNotificationAsRead, apiData);
      });
    } catch (e) {
      console.log('Error', e);
    }
  };

  const getDetails = item =>
    [
      {label: 'Order Number:', value: item.ORDERNO},
      {label: 'Product:', value: item.PROD},
      {label: 'Quantity (Bags):', value: cleanNumber(item.QTY) || 0},
      {label: 'Location:', value: item.NAME},
      {label: 'Created Date:', value: item.ORDDATE1},
      {label: 'Issued Date:', value: item.ORDDATE1},
      item?.READDATE && {
        label: 'Read Date:',
        value: item.READDATE,
        isHighlighted: true,
        color: COLORS.green,
      },
    ].filter(Boolean);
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
      newOrdersData,
      loading,
      scrollViewRef,
    },
    functions: {
      getDetails,
      toggleAccordion,
      scrollToTop,
    },
  };
};

export default useNewOrdersViewModel;
