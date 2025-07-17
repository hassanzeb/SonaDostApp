import {useCallback, useState} from 'react';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';
import {CLIENT} from '../../config';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';
import {COLORS} from '../theme/colors';

const useOtherNotificationsViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const getOtherNotifications = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `DEALER eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.notification.otherNotifications, apiData);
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
      getOtherNotifications();
    }, []),
  );

  const markNotificationAsRead = async notifications => {
    try {
      notifications?.forEach(async item => {
        let apiData = {
          Dealer: item?.DEALER,
          Docnumb: item?.NOTCODE,
          Doctype: 'GN',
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
      {label: 'Title:', value: item?.NOTTITLE},
      {
        label: 'Date:',
        value: item?.NOTDATE
          ? moment(item?.NOTDATE, 'DDMMYYYY').format('DD-MM-YYYY')
          : '--',
      },
      {label: 'Description:', value: item?.NOTDESC},
      item?.READDATE && {
        label: 'Read Date:',
        value: item?.READDATE,
        isHighlighted: true,
        color: COLORS.green,
      },
    ].filter(Boolean);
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

export default useOtherNotificationsViewModel;
