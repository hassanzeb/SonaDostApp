import {useCallback, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';
import {CLIENT} from '../../config';
import {COLORS} from '../theme/colors';
import {cleanNumber} from '../utils';

const useInvoiceNotificationViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const scrollViewRef = useRef(null);

  const getInvoice = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `DEALER eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.invoice.invoiceNotif, apiData);
      if (res?.d?.results?.length > 0) {
        let _res = res?.d?.results?.map(item => ({
          ...item,
          BILLDATE: item?.BILLDATE
            ? moment(item?.BILLDATE, 'DDMMYYYY').format('DD-MM-YYYY')
            : '--',
        }));

        const unreadItems = res?.d?.results?.filter(
          item => item.RECTYP === 'NEW',
        );
        if (unreadItems.length > 0) {
          markNotificationAsRead(unreadItems);
        }
        setData(_res);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };
  useFocusEffect(
    useCallback(() => {
      getInvoice();
    }, []),
  );
  const getInvoiceDetails = item =>
    [
      {label: 'Invoice Number:', value: item?.INVNO},
      {label: 'Product:', value: item?.PROD},
      {
        label: 'Quantity (Bags):',
        value: item?.QTY ? cleanNumber(item?.QTY) : 0,
      },
      {label: 'Created Date:', value: item?.BILLDATE},
      {label: 'Location:', value: item?.NAME},
      {label: 'Issued Date:', value: item?.BILLDATE},
      item?.READDATE && {
        label: 'Read:',
        value: item?.READDATE,
        isHighlighted: true,
        color: COLORS.green,
      },
    ].filter(Boolean);

  const markNotificationAsRead = async notifications => {
    try {
      notifications?.forEach(async item => {
        let apiData = {
          Dealer: item?.DEALER,
          Docnumb: item?.INVNO,
          Doctype: item?.DOCTYPE,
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
      getInvoiceDetails,
      toggleAccordion,
      scrollToTop,
    },
  };
};

export default useInvoiceNotificationViewModel;
