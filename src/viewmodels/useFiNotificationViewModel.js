import {useFocusEffect} from '@react-navigation/native';
import {useCallback, useRef, useState} from 'react';
import {CLIENT} from '../../config';
import {useSelector} from 'react-redux';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import moment from 'moment';
import {COLORS} from '../theme/colors';
import {formatCurrency} from '../utils';

const useFiNotificationViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const scrollViewRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const getF1Details = item =>
    [
      {label: 'F1 Number:', value: item?.FINO},
      {label: 'Bank:', value: item?.BANK},
      {
        label: 'Amount:',
        value: item.DOC_AMT ? formatCurrency(item?.DOC_AMT) : 'PKR 0',
      },
      {label: 'Finist Type:', value: item?.FIINST_TYPE},
      {
        label: 'Created Date:',
        value: moment(item?.EX_DOC_DATE, 'DDMMYYYY').format('DD-MM-YYYY'),
      },
      item?.READDATE && {
        label: 'Read:',
        value: item.READDATE,
        isHighlighted: true,
        color: COLORS.green,
      },
    ].filter(Boolean);

  const getFiNotifications = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `CUST eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.notification.fiNotifications, apiData);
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
      getFiNotifications();
    }, []),
  );

  const markNotificationAsRead = async notifications => {
    try {
      notifications?.forEach(async item => {
        let apiData = {
          Dealer: item?.DEALER,
          Docnumb: item?.SFINO,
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
      scrollViewRef,
      loading,
    },
    functions: {
      getF1Details,
      toggleAccordion,
      scrollToTop,
    },
  };
};

export default useFiNotificationViewModel;
