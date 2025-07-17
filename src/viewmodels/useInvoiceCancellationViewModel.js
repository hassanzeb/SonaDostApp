import {useCallback, useState} from 'react';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import moment from 'moment';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {CLIENT} from '../../config';
import {cleanNumber} from '../utils';
import {COLORS} from '../theme/colors';

const useInvoiceCancellationViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const getCancelledInvoice = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `DEALER eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(
        endpoints.notification.getInvoiceCancellation,
        apiData,
      );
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
      getCancelledInvoice();
    }, []),
  );

  const markNotificationAsRead = async notifications => {
    try {
      notifications?.forEach(async item => {
        let apiData = {
          Dealer: item?.DEALER,
          Docnumb: item?.INVNO,
          Doctype: 'IC',
          Readdate: moment().format('DD-MM-YYYY hh:mm A'),
        };
        await post(endpoints.notification.markNotificationAsRead, apiData);
      });
    } catch (e) {
      console.log('Error', e);
    }
  };
  const getDetails = item => [
    {label: 'Invoice Number:', value: item?.INVNO},
    {
      label: 'Bill Date:',
      value: moment(item?.BILLDATE, 'DDMMYYYY').format('DD-MM-YYYY'),
    },
    {
      label: 'Cancel Date:',
      value: moment(item?.CANCELDAT, 'DDMMYYYY').format('DD-MM-YYYY'),
    },
    {
      label: 'Quantity (Bags):',
      value: item?.QTY ? cleanNumber(item?.QTY) : '0',
    },
    item?.READDATE && {
      label: 'Read Date:',
      value: item?.READDATE,
      isHighlighted: true,
      color: COLORS.green,
    },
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
      getDetails,
      toggleAccordion,
    },
  };
};

export default useInvoiceCancellationViewModel;
