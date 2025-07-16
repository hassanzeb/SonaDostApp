import {useCallback, useState} from 'react';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {CLIENT} from '../../config';
import moment from 'moment';
import {formatCurrency} from '../utils';

const useFICancellationsViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const getDetails = item =>
    [
      {label: 'FI Number:', value: item?.FINO},
      {label: 'Bank:', value: item?.BANK},
      {
        label: 'Amount:',
        value: item.DOC_AMT ? formatCurrency(item.DOC_AMT) : 'PKR 0',
      },
      {
        label: 'Issued Date:',
        value: item.SFIDATE
          ? moment(item.SFIDATE, 'DDMMYYYY').format('DD-MM-YYYY')
          : '--',
      },
      item?.READDATE && {label: 'Read:', value: item.READDATE, isBold: true},
    ].filter(Boolean);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  const loadData = async () => {
    try {
      let apiData = {
        'sap-client': CLIENT,
        $filter: `CUST eq '${user?.CUSTCODE}'`,
        $format: 'json',
      };
      setLoading(true);
      const res = await get(endpoints.notification.fiCancellation, apiData);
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

  const markNotificationAsRead = async notifications => {
    try {
      notifications?.forEach(async item => {
        let apiData = {
          Dealer: item?.DEALER,
          Docnumb: item?.FINO,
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

export default useFICancellationsViewModel;
