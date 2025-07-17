import {useCallback, useState} from 'react';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {CLIENT} from '../../config';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';
import {COLORS} from '../theme/colors';
import {cleanNumber} from '../utils';

const useCancelledOrderViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const getDetails = item =>
    [
      {label: 'Order Number:', value: item?.ORDERNO},
      {
        label: 'Product:',
        value: item?.PROD,
      },
      {
        label: 'Quantity (Bags):',
        value: item?.QTY ? cleanNumber(item?.QTY) : '0',
      },
      {
        label: 'Created Date:',
        value: moment(item?.ORDDATE1, 'DDMMYYYY').format('DD-MM-YYYY'),
      },

      {
        label: 'Cancelled Date:',
        value: moment(item?.CANCDATE, 'DDMMYYYY').format('DD-MM-YYYY'),
      },

      item?.READDATE && {
        label: 'Read:',
        value: item?.READDATE,
        isHighlighted: true,
        color: COLORS.green,
      },
    ].filter(Boolean);

  const getCancelledOrders = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `DEALER eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.notification.cancelledOrders, apiData);
      if (res?.d?.results?.length > 0) {
        const unreadItems = res?.d?.results?.filter(
          item => item.RECTYP === 'NEW',
        );
        if (unreadItems.length > 0) {
          markNotificationAsRead(unreadItems);
        }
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
      getCancelledOrders();
    }, []),
  );

  const markNotificationAsRead = async notifications => {
    try {
      notifications?.forEach(async item => {
        let apiData = {
          Dealer: item?.DEALER,
          Docnumb: item?.ORDERNO,
          Doctype: 'OC',
          Readdate: moment().format('DD-MM-YYYY hh:mm A'),
        };
        await post(endpoints.notification.markNotificationAsRead, apiData);
      });
    } catch (e) {
      console.log('Error', e);
    }
  };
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
      getDetails,
      toggleAccordion,
    },
  };
};

export default useCancelledOrderViewModel;
